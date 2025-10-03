import { useState } from 'react';

const Appointments = () => {
  const [activeTab, setActiveTab] = useState('upcoming');
  
  // Mock appointment data
  const appointments = {
    upcoming: [
      { id: 1, patient: 'John Doe', type: 'Follow-up', date: '2023-10-15', time: '10:00 AM', status: 'confirmed' },
      { id: 2, patient: 'Jane Smith', type: 'Consultation', date: '2023-10-15', time: '11:30 AM', status: 'confirmed' },
      { id: 3, patient: 'Robert Johnson', type: 'Check-up', date: '2023-10-16', time: '09:15 AM', status: 'pending' },
    ],
    completed: [
      { id: 4, patient: 'Emily Davis', type: 'Follow-up', date: '2023-10-14', time: '02:00 PM', status: 'completed' },
      { id: 5, patient: 'Michael Brown', type: 'Consultation', date: '2023-10-13', time: '10:30 AM', status: 'completed' },
    ],
    cancelled: [
      { id: 6, patient: 'Sarah Wilson', type: 'Check-up', date: '2023-10-12', time: '03:45 PM', status: 'cancelled' },
    ]
  };

  const handleStatusChange = (appointmentId, newStatus) => {
    // In a real app, this would update the appointment status in the backend
    console.log(`Appointment ${appointmentId} status changed to ${newStatus}`);
  };

  const renderAppointmentCard = (appointment) => (
    <div key={appointment.id} className="p-4 border rounded-lg mb-3 hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start">
        <div>
          <h3 className="font-medium text-gray-900">{appointment.patient}</h3>
          <p className="text-sm text-gray-500">{appointment.type}</p>
          <div className="mt-2 flex items-center text-sm text-gray-500">
            <span className="mr-4">📅 {appointment.date}</span>
            <span>🕒 {appointment.time}</span>
          </div>
        </div>
        <div className="flex space-x-2">
          {appointment.status === 'pending' && (
            <>
              <button 
                onClick={() => handleStatusChange(appointment.id, 'confirmed')}
                className="px-3 py-1 text-sm bg-green-100 text-green-800 rounded hover:bg-green-200"
              >
                Confirm
              </button>
              <button 
                onClick={() => handleStatusChange(appointment.id, 'cancelled')}
                className="px-3 py-1 text-sm bg-red-100 text-red-800 rounded hover:bg-red-200"
              >
                Cancel
              </button>
            </>
          )}
          {appointment.status === 'confirmed' && (
            <span className="px-3 py-1 text-sm bg-blue-100 text-blue-800 rounded">
              Confirmed
            </span>
          )}
          {appointment.status === 'completed' && (
            <span className="px-3 py-1 text-sm bg-gray-100 text-gray-800 rounded">
              Completed
            </span>
          )}
          {appointment.status === 'cancelled' && (
            <span className="px-3 py-1 text-sm bg-red-100 text-red-800 rounded">
              Cancelled
            </span>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-800">Appointments</h1>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
          + New Appointment
        </button>
      </div>
      
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <div className="border-b border-gray-200">
          <nav className="flex -mb-px">
            {['upcoming', 'completed', 'cancelled'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`py-4 px-6 text-center border-b-2 font-medium text-sm ${
                  activeTab === tab
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
                {appointments[tab].length > 0 && (
                  <span className="ml-2 bg-gray-100 text-gray-600 text-xs font-medium px-2 py-0.5 rounded-full">
                    {appointments[tab].length}
                  </span>
                )}
              </button>
            ))}
          </nav>
        </div>
        
        <div className="p-6">
          {appointments[activeTab].length > 0 ? (
            <div className="space-y-4">
              {appointments[activeTab].map(renderAppointmentCard)}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-500">No {activeTab} appointments found.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Appointments;
