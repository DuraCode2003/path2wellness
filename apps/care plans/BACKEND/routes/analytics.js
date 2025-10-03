// Analytics Routes
import express from 'express';
import { User, CarePlan, ProgressLog, Symptom } from '../models/index.js';
import { authenticate, authorize } from '../middleware/auth.js';

const router = express.Router();

// Patient analytics - personal dashboard
router.get('/patient/:patientId', authenticate, async (req, res) => {
  try {
    const { patientId } = req.params;
    
    // Check authorization - patients can only see their own data
    if (req.user.role === 'patient' && req.user._id.toString() !== patientId) {
      return res.status(403).json({ error: 'Access denied' });
    }

    const [carePlans, progressLogs, symptoms] = await Promise.all([
      CarePlan.find({ patient: patientId }).sort({ createdAt: -1 }),
      ProgressLog.find({ patient: patientId }).sort({ createdAt: -1 }).limit(30),
      Symptom.find({ patient: patientId }).sort({ createdAt: -1 }).limit(20)
    ]);

    // Calculate progress metrics
    const painLevels = progressLogs.filter(log => log.painLevel !== undefined).map(log => ({
      date: log.date,
      value: log.painLevel
    }));

    const moodTrends = progressLogs.filter(log => log.mood).map(log => ({
      date: log.date,
      mood: log.mood
    }));

    const symptomsByCategory = symptoms.reduce((acc, symptom) => {
      acc[symptom.category] = (acc[symptom.category] || 0) + 1;
      return acc;
    }, {});

    const activePlans = carePlans.filter(plan => plan.status === 'Active').length;
    const completedPlans = carePlans.filter(plan => plan.status === 'Completed').length;

    res.json({
      summary: {
        totalCarePlans: carePlans.length,
        activePlans,
        completedPlans,
        totalProgressLogs: progressLogs.length,
        totalSymptoms: symptoms.length
      },
      charts: {
        painLevels: painLevels.slice(-14), // Last 14 entries
        moodTrends: moodTrends.slice(-14),
        symptomsByCategory,
        carePlanStatus: {
          Active: activePlans,
          Completed: completedPlans,
          Cancelled: carePlans.filter(plan => plan.status === 'Cancelled').length,
          'On Hold': carePlans.filter(plan => plan.status === 'On Hold').length
        }
      },
      recentActivity: {
        latestProgressLog: progressLogs[0],
        latestSymptom: symptoms[0],
        upcomingFollowUps: carePlans
          .flatMap(plan => plan.followUps.filter(fu => !fu.completed && new Date(fu.date) > new Date()))
          .sort((a, b) => new Date(a.date) - new Date(b.date))
          .slice(0, 5)
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Doctor analytics - patient overview
router.get('/doctor/:doctorId/patients', authenticate, authorize('doctor', 'admin'), async (req, res) => {
  try {
    const { doctorId } = req.params;
    
    // Check authorization - doctors can only see their own patients
    if (req.user.role === 'doctor' && req.user._id.toString() !== doctorId) {
      return res.status(403).json({ error: 'Access denied' });
    }

    const carePlans = await CarePlan.find({ doctor: doctorId })
      .populate('patient', 'name email')
      .sort({ createdAt: -1 });

    const patientIds = carePlans.map(plan => plan.patient._id);
    
    const [progressLogs, symptoms] = await Promise.all([
      ProgressLog.find({ patient: { $in: patientIds } }).sort({ createdAt: -1 }),
      Symptom.find({ patient: { $in: patientIds } }).sort({ createdAt: -1 })
    ]);

    // High priority alerts
    const criticalSymptoms = symptoms.filter(s => s.severity === 'critical' && !s.resolved);
    const highPainLogs = progressLogs.filter(log => log.painLevel >= 8);
    
    // Department statistics
    const departmentStats = carePlans.reduce((acc, plan) => {
      acc[plan.department] = (acc[plan.department] || 0) + 1;
      return acc;
    }, {});

    res.json({
      summary: {
        totalPatients: new Set(patientIds.map(id => id.toString())).size,
        totalCarePlans: carePlans.length,
        activeCarePlans: carePlans.filter(plan => plan.status === 'Active').length,
        criticalAlerts: criticalSymptoms.length + highPainLogs.length
      },
      alerts: {
        criticalSymptoms: criticalSymptoms.slice(0, 10),
        highPainReports: highPainLogs.slice(0, 10)
      },
      charts: {
        departmentDistribution: departmentStats,
        carePlanStatus: carePlans.reduce((acc, plan) => {
          acc[plan.status] = (acc[plan.status] || 0) + 1;
          return acc;
        }, {}),
        recentActivity: progressLogs.slice(0, 20)
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Admin analytics - system overview
router.get('/admin/overview', authenticate, authorize('admin'), async (req, res) => {
  try {
    const [users, carePlans, progressLogs, symptoms] = await Promise.all([
      User.find(),
      CarePlan.find(),
      ProgressLog.find().sort({ createdAt: -1 }).limit(100),
      Symptom.find().sort({ createdAt: -1 }).limit(100)
    ]);

    const usersByRole = users.reduce((acc, user) => {
      acc[user.role] = (acc[user.role] || 0) + 1;
      return acc;
    }, {});

    const plansByDepartment = carePlans.reduce((acc, plan) => {
      acc[plan.department] = (acc[plan.department] || 0) + 1;
      return acc;
    }, {});

    const plansByStatus = carePlans.reduce((acc, plan) => {
      acc[plan.status] = (acc[plan.status] || 0) + 1;
      return acc;
    }, {});

    // Monthly activity trends
    const now = new Date();
    const sixMonthsAgo = new Date(now.getFullYear(), now.getMonth() - 6, 1);
    
    const monthlyActivity = {};
    for (let i = 0; i < 6; i++) {
      const month = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const monthKey = month.toISOString().slice(0, 7); // YYYY-MM format
      monthlyActivity[monthKey] = {
        carePlans: 0,
        progressLogs: 0,
        symptoms: 0
      };
    }

    carePlans.forEach(plan => {
      const monthKey = plan.createdAt.toISOString().slice(0, 7);
      if (monthlyActivity[monthKey]) {
        monthlyActivity[monthKey].carePlans++;
      }
    });

    progressLogs.forEach(log => {
      const monthKey = log.createdAt.toISOString().slice(0, 7);
      if (monthlyActivity[monthKey]) {
        monthlyActivity[monthKey].progressLogs++;
      }
    });

    symptoms.forEach(symptom => {
      const monthKey = symptom.createdAt.toISOString().slice(0, 7);
      if (monthlyActivity[monthKey]) {
        monthlyActivity[monthKey].symptoms++;
      }
    });

    res.json({
      summary: {
        totalUsers: users.length,
        totalCarePlans: carePlans.length,
        totalProgressLogs: progressLogs.length,
        totalSymptoms: symptoms.length
      },
      charts: {
        usersByRole,
        plansByDepartment,
        plansByStatus,
        monthlyActivity: Object.entries(monthlyActivity)
          .sort(([a], [b]) => a.localeCompare(b))
          .map(([month, data]) => ({ month, ...data }))
      },
      systemHealth: {
        activeUsers: users.filter(user => user.isActive).length,
        recentLogins: users.filter(user => user.lastLogin && user.lastLogin > new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)).length,
        criticalSymptoms: symptoms.filter(s => s.severity === 'critical' && !s.resolved).length
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
