import React, { useState, useEffect } from 'react';

const Reports = () => {
  const [reportData, setReportData] = useState({
    monthlyStats: {},
    patientGrowth: [],
    aiPerformance: {},
    doctorPerformance: []
  });
  const [selectedPeriod, setSelectedPeriod] = useState('monthly');
  const [selectedReport, setSelectedReport] = useState('overview');

  useEffect(() => {
    // Mock data - in a real app, fetch from API
    setReportData({
      monthlyStats: {
        totalPatients: 5247,
        newPatients: 342,
        totalAppointments: 1432,
        completedAppointments: 1289,
        aiInteractions: 12850,
        avgResponseTime: '2.3s',
        patientSatisfaction: 94.2
      },
      patientGrowth: [
        { month: 'Jan', pregnancy: 120, ent: 85 },
        { month: 'Feb', pregnancy: 135, ent: 92 },
        { month: 'Mar', pregnancy: 148, ent: 98 },
        { month: 'Apr', pregnancy: 162, ent: 105 },
        { month: 'May', pregnancy: 178, ent: 112 },
        { month: 'Jun', pregnancy: 195, ent: 118 }
      ],
      aiPerformance: {
        totalQueries: 12850,
        resolvedQueries: 11563,
        avgResponseTime: 2.3,
        satisfactionRate: 92.1,
        topQueries: [
          { query: 'Pregnancy symptoms', count: 1245 },
          { query: 'ENT appointment booking', count: 987 },
          { query: 'Medication information', count: 856 },
          { query: 'Test results inquiry', count: 743 },
          { query: 'Doctor availability', count: 632 }
        ]
      },
      doctorPerformance: [
        { name: 'Dr. Emily Johnson', specialty: 'Obstetrics', patients: 145, rating: 4.9, appointments: 178 },
        { name: 'Dr. Robert Smith', specialty: 'ENT', patients: 132, rating: 4.8, appointments: 165 },
        { name: 'Dr. Lisa Anderson', specialty: 'Obstetrics', patients: 128, rating: 4.7, appointments: 156 },
        { name: 'Dr. Michael Chen', specialty: 'ENT', patients: 119, rating: 4.8, appointments: 142 },
        { name: 'Dr. Sarah Williams', specialty: 'Obstetrics', patients: 115, rating: 4.6, appointments: 138 }
      ]
    });
  }, []);

  const OverviewReport = () => (
    <div className="space-y-6">
      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="flex items-center">
            <div className="w-12 h-12 rounded-full gradient-light flex items-center justify-center text-2xl mr-4">
              🤰
            </div>
            <div>
              <p className="text-sm text-gray-500">Total Patients</p>
              <p className="text-2xl font-bold text-gray-800">{reportData.monthlyStats.totalPatients?.toLocaleString()}</p>
              <p className="text-xs text-green-600">+{reportData.monthlyStats.newPatients} new this month</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="flex items-center">
            <div className="w-12 h-12 rounded-full gradient-light flex items-center justify-center text-2xl mr-4">
              📅
            </div>
            <div>
              <p className="text-sm text-gray-500">Appointments</p>
              <p className="text-2xl font-bold text-gray-800">{reportData.monthlyStats.totalAppointments?.toLocaleString()}</p>
              <p className="text-xs text-blue-600">{reportData.monthlyStats.completedAppointments} completed</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="flex items-center">
            <div className="w-12 h-12 rounded-full gradient-light flex items-center justify-center text-2xl mr-4">
              🤖
            </div>
            <div>
              <p className="text-sm text-gray-500">AI Interactions</p>
              <p className="text-2xl font-bold text-gray-800">{reportData.monthlyStats.aiInteractions?.toLocaleString()}</p>
              <p className="text-xs text-purple-600">Avg: {reportData.monthlyStats.avgResponseTime}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="flex items-center">
            <div className="w-12 h-12 rounded-full gradient-light flex items-center justify-center text-2xl mr-4">
              ⭐
            </div>
            <div>
              <p className="text-sm text-gray-500">Satisfaction</p>
              <p className="text-2xl font-bold text-gray-800">{reportData.monthlyStats.patientSatisfaction}%</p>
              <p className="text-xs text-green-600">Patient rating</p>
            </div>
          </div>
        </div>
      </div>

      {/* Patient Growth Chart */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h3 className="text-lg font-semibold mb-6">Patient Growth Trends</h3>
        <div className="space-y-4">
          {reportData.patientGrowth.map((month, index) => (
            <div key={index} className="flex items-center space-x-4">
              <div className="w-12 text-sm font-medium text-gray-600">{month.month}</div>
              <div className="flex-1 flex space-x-2">
                <div className="flex-1 bg-gray-200 rounded-full h-4 relative">
                  <div 
                    className="bg-gradient-to-r from-pink-400 to-pink-600 h-4 rounded-full"
                    style={{ width: `${(month.pregnancy / 200) * 100}%` }}
                  ></div>
                  <span className="absolute inset-0 flex items-center justify-center text-xs font-medium text-white">
                    Pregnancy: {month.pregnancy}
                  </span>
                </div>
                <div className="flex-1 bg-gray-200 rounded-full h-4 relative">
                  <div 
                    className="bg-gradient-to-r from-blue-400 to-blue-600 h-4 rounded-full"
                    style={{ width: `${(month.ent / 150) * 100}%` }}
                  ></div>
                  <span className="absolute inset-0 flex items-center justify-center text-xs font-medium text-white">
                    ENT: {month.ent}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const AIReport = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h4 className="font-semibold text-gray-800 mb-2">Total Queries</h4>
          <p className="text-3xl font-bold text-blue-600">{reportData.aiPerformance.totalQueries?.toLocaleString()}</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h4 className="font-semibold text-gray-800 mb-2">Resolution Rate</h4>
          <p className="text-3xl font-bold text-green-600">
            {((reportData.aiPerformance.resolvedQueries / reportData.aiPerformance.totalQueries) * 100).toFixed(1)}%
          </p>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h4 className="font-semibold text-gray-800 mb-2">Satisfaction</h4>
          <p className="text-3xl font-bold text-purple-600">{reportData.aiPerformance.satisfactionRate}%</p>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm p-6">
        <h3 className="text-lg font-semibold mb-6">Top AI Queries</h3>
        <div className="space-y-4">
          {reportData.aiPerformance.topQueries?.map((query, index) => (
            <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center">
                <span className="w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-sm font-medium mr-3">
                  {index + 1}
                </span>
                <span className="font-medium">{query.query}</span>
              </div>
              <span className="text-gray-600">{query.count.toLocaleString()} queries</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const DoctorReport = () => (
    <div className="bg-white rounded-xl shadow-sm overflow-hidden">
      <div className="p-6">
        <h3 className="text-lg font-semibold mb-6">Doctor Performance</h3>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Doctor</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Specialty</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Patients</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Appointments</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Rating</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {reportData.doctorPerformance.map((doctor, index) => (
              <tr key={index}>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <div className="flex-shrink-0 h-10 w-10 rounded-full gradient-light flex items-center justify-center">
                      👨‍⚕️
                    </div>
                    <div className="ml-4">
                      <div className="text-sm font-medium text-gray-900">{doctor.name}</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-blue-100 text-blue-800">
                    {doctor.specialty}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{doctor.patients}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{doctor.appointments}</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <span className="text-yellow-400 mr-1">⭐</span>
                    <span className="text-sm font-medium">{doctor.rating}</span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <h1 className="text-2xl font-bold text-gray-800">Reports & Analytics</h1>
        <div className="flex gap-3">
          <select
            value={selectedPeriod}
            onChange={(e) => setSelectedPeriod(e.target.value)}
            className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="weekly">Weekly</option>
            <option value="monthly">Monthly</option>
            <option value="quarterly">Quarterly</option>
            <option value="yearly">Yearly</option>
          </select>
          <button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2 rounded-lg hover:opacity-90 transition-opacity">
            Export Report
          </button>
        </div>
      </div>

      {/* Report Navigation */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <div className="flex flex-wrap gap-2">
          {[
            { key: 'overview', label: 'Overview', icon: '📊' },
            { key: 'ai', label: 'AI Performance', icon: '🤖' },
            { key: 'doctors', label: 'Doctor Performance', icon: '👨‍⚕️' }
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setSelectedReport(tab.key)}
              className={`flex items-center px-4 py-2 rounded-lg transition-colors ${
                selectedReport === tab.key
                  ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              <span className="mr-2">{tab.icon}</span>
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Report Content */}
      {selectedReport === 'overview' && <OverviewReport />}
      {selectedReport === 'ai' && <AIReport />}
      {selectedReport === 'doctors' && <DoctorReport />}
    </div>
  );
};

export default Reports;
