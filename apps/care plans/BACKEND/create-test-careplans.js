// Create Test Care Plans
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { User, CarePlan } from './models/index.js';

dotenv.config();

async function createTestCarePlans() {
  try {
    console.log('🔌 Connecting to MongoDB...');
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/path2wellness');
    console.log('✅ Connected to MongoDB');

    // Find test users
    const patient = await User.findOne({ email: 'patient@test.com' });
    const doctor = await User.findOne({ email: 'doctor@test.com' });

    if (!patient || !doctor) {
      console.log('❌ Test users not found. Please create test users first.');
      return;
    }

    // Clear existing test care plans
    await CarePlan.deleteMany({
      $or: [
        { patient: patient._id },
        { doctor: doctor._id }
      ]
    });
    console.log('🗑️  Cleared existing test care plans');

    // Create test care plans
    const testCarePlans = [
      {
        title: 'General Health Checkup Plan',
        description: 'Regular health monitoring and preventive care',
        department: 'General',
        patient: patient._id,
        doctor: doctor._id,
        instructions: 'Regular checkups, blood tests, and lifestyle monitoring. Follow up every 3 months.',
        prescriptions: [
          {
            medication: 'Multivitamin',
            dosage: '1 tablet',
            frequency: 'Daily',
            duration: '3 months',
            notes: 'Take with breakfast'
          }
        ],
        followUps: [
          {
            date: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days from now
            type: 'Regular Checkup',
            description: 'Monthly health assessment',
            completed: false
          }
        ],
        lifestyle: ['Regular exercise', 'Balanced diet', 'Adequate sleep'],
        status: 'Active',
        priority: 'Medium',
        specialAttention: false,
        careType: 'general'
      },
      {
        title: 'Gynecology Pre-Care Plan',
        description: 'Comprehensive prenatal care and monitoring',
        department: 'Gynecology',
        patient: patient._id,
        doctor: doctor._id,
        instructions: `Pre-Care (Before delivery/surgery/treatment)
        
• Regular prenatal checkups: Weekly/bi-weekly visits
• Routine tests: Ultrasound scans, blood sugar, blood pressure monitoring  
• Prescribed supplements: Folic acid, iron, vitamins
• Nutrition guidance: Safe exercises, balanced diet
• Risk monitoring: Gestational diabetes, high blood pressure, abnormal fetal movement`,
        prescriptions: [
          {
            medication: 'Folic Acid',
            dosage: '400mcg',
            frequency: 'Daily',
            duration: 'Throughout pregnancy',
            notes: 'Essential for fetal development'
          },
          {
            medication: 'Iron Supplement',
            dosage: '65mg',
            frequency: 'Daily',
            duration: 'As needed',
            notes: 'Take with vitamin C for better absorption'
          }
        ],
        followUps: [
          {
            date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 1 week
            type: 'Prenatal Checkup',
            description: 'Weekly prenatal monitoring',
            completed: false
          },
          {
            date: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000), // 2 weeks
            type: 'Ultrasound Scan',
            description: 'Fetal development assessment',
            completed: false
          }
        ],
        lifestyle: ['Prenatal yoga', 'Balanced nutrition', 'Regular rest', 'Avoid alcohol and smoking'],
        status: 'Active',
        priority: 'High',
        specialAttention: true,
        specialAttentionNotes: 'High-risk pregnancy - monitor blood pressure closely. Patient has history of gestational diabetes.',
        careType: 'pre-care'
      },
      {
        title: 'Gynecology Post-Care Plan',
        description: 'Postnatal recovery and monitoring',
        department: 'Gynecology',
        patient: patient._id,
        doctor: doctor._id,
        instructions: `Post-Care (After delivery/surgery/treatment)
        
• Scheduled checkups: At 1 week and 6 weeks postnatal
• Pain management: Wound healing observation
• Lactation support: Breastfeeding counseling
• Family planning: Mental health counseling (postpartum depression awareness)
• Emergency monitoring: Excessive bleeding, infection, severe complications`,
        prescriptions: [
          {
            medication: 'Ibuprofen',
            dosage: '400mg',
            frequency: 'Every 6 hours as needed',
            duration: '1 week',
            notes: 'For pain management'
          }
        ],
        followUps: [
          {
            date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 1 week
            type: 'Postnatal Checkup',
            description: '1-week postnatal assessment',
            completed: false
          },
          {
            date: new Date(Date.now() + 42 * 24 * 60 * 60 * 1000), // 6 weeks
            type: 'Postnatal Checkup',
            description: '6-week postnatal assessment',
            completed: false
          }
        ],
        lifestyle: ['Gradual return to activity', 'Proper nutrition for breastfeeding', 'Mental health awareness'],
        status: 'Active',
        priority: 'High',
        specialAttention: false,
        careType: 'post-care'
      }
    ];

    const createdPlans = await CarePlan.insertMany(testCarePlans);
    console.log(`✅ Created ${createdPlans.length} test care plans successfully!`);
    
    console.log('\n🎯 Test Care Plans Created:');
    createdPlans.forEach((plan, index) => {
      console.log(`${index + 1}. ${plan.title} (${plan.department})`);
    });
    
  } catch (error) {
    console.error('❌ Error creating test care plans:', error.message);
  } finally {
    await mongoose.disconnect();
    console.log('\n🔌 Disconnected from MongoDB');
  }
}

createTestCarePlans();
