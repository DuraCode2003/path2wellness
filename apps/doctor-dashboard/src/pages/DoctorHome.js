import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Users, Calendar, AlertTriangle } from 'lucide-react';

const DoctorHome = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [stats, setStats] = useState({
    totalPatients: 0,
    todayAppointments: 0,
    pendingConsultations: 0,
    completedToday: 0
  });

  useEffect(() => {
    const userData = JSON.parse(localStorage.getItem("user") || "{}");
    setUser(userData);
    
    // Mock stats for now
    setStats({
      totalPatients: 12,
      todayAppointments: 5,
      pendingConsultations: 3,
      completedToday: 2
    });
  }, []);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-800">Welcome, {user?.name || 'Doctor'}</h1>
      
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Total Patients" 
          value={stats.totalPatients} 
          icon="👥"
          color="blue"
        />
        <StatCard 
          title="Today's Appointments" 
          value={stats.todayAppointments} 
          icon="📅"
          color="green"
        />
        <StatCard 
          title="Pending Consultations" 
          value={stats.pendingConsultations} 
          icon="⏳"
          color="yellow"
        />
        <StatCard 
          title="Completed Today" 
          value={stats.completedToday} 
          icon="✅"
          color="purple"
        />
      </div>

      {/* Main Navigation Buttons */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <button
          onClick={() => navigate('/profile/doctor-patients')}
          className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition-shadow text-left group"
        >
          <div className="flex items-center mb-4">
            <div className="bg-blue-100 w-12 h-12 rounded-lg flex items-center justify-center mr-4 group-hover:bg-blue-200 transition-colors">
              <Users className="h-6 w-6 text-blue-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900">Patient Management</h3>
          </div>
          <p className="text-gray-600">View and manage your assigned patients</p>
        </button>

        <button
          onClick={() => navigate('/doctor-appointments/dashboard')}
          className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition-shadow text-left group"
        >
          <div className="flex items-center mb-4">
            <div className="bg-green-100 w-12 h-12 rounded-lg flex items-center justify-center mr-4 group-hover:bg-green-200 transition-colors">
              <Calendar className="h-6 w-6 text-green-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900">Schedule</h3>
          </div>
          <p className="text-gray-600">Manage your availability and appointments</p>
        </button>

        <button
          onClick={() => navigate('/pathai/escalations')}
          className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition-shadow text-left group"
        >
          <div className="flex items-center mb-4">
            <div className="bg-red-100 w-12 h-12 rounded-lg flex items-center justify-center mr-4 group-hover:bg-red-200 transition-colors">
              <AlertTriangle className="h-6 w-6 text-red-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900">Escalation Tickets</h3>
          </div>
          <p className="text-gray-600">Review AI-generated critical cases</p>
        </button>
      </div>

      {/* Upcoming Appointments */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold">Upcoming Appointments</h2>
          <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
            View All
          </button>
        </div>
        <div className="space-y-4">
          {[1, 2, 3].map((item) => (
            <div key={item} className="flex items-center p-3 hover:bg-gray-50 rounded-lg transition-colors">
              <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 mr-4">
                <span className="text-xl">👤</span>
              </div>
              <div className="flex-1">
                <h3 className="font-medium">Patient {item}</h3>
                <p className="text-sm text-gray-500">10:30 AM - 11:00 AM</p>
              </div>
              <div className="flex space-x-2">
                <button className="p-2 text-gray-500 hover:text-blue-600">
                  <span className="text-xl">📞</span>
                </button>
                <button className="p-2 text-gray-500 hover:text-green-600">
                  <span className="text-xl">✅</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const StatCard = ({ title, value, icon, color }) => {
  const colorClasses = {
    blue: 'bg-blue-50 text-blue-600',
    green: 'bg-green-50 text-green-600',
    yellow: 'bg-yellow-50 text-yellow-600',
    purple: 'bg-purple-50 text-purple-600',
  };

  return (
    <div className="bg-white rounded-xl shadow-sm p-6 flex items-center">
      <div className={`w-12 h-12 rounded-full ${colorClasses[color]} flex items-center justify-center mr-4`}>
        <span className="text-2xl">{icon}</span>
      </div>
      <div>
        <p className="text-sm text-gray-500">{title}</p>
        <p className="text-2xl font-bold">{value}</p>
      </div>
    </div>
  );
};

export default DoctorHome;
