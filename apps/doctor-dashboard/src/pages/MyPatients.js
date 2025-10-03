import React, { useState, useEffect } from 'react';

const MyPatients = () => {
  const [patients, setPatients] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPatient, setSelectedPatient] = useState(null);

  // Mock patient data - replace with actual API call
  useEffect(() => {
    const mockPatients = [
      {
        id: 1,
        name: 'John Doe',
        age: 45,
        gender: 'Male',
        phone: '+1 (555) 123-4567',
        email: 'john.doe@email.com',
        lastVisit: '2024-01-15',
        condition: 'Hypertension',
        status: 'Active'
      },
      {
        id: 2,
        name: 'Jane Smith',
        age: 32,
        gender: 'Female',
        phone: '+1 (555) 987-6543',
        email: 'jane.smith@email.com',
        lastVisit: '2024-01-10',
        condition: 'Diabetes Type 2',
        status: 'Active'
      },
      {
        id: 3,
        name: 'Robert Johnson',
        age: 58,
        gender: 'Male',
        phone: '+1 (555) 456-7890',
        email: 'robert.j@email.com',
        lastVisit: '2024-01-08',
        condition: 'Arthritis',
        status: 'Follow-up Required'
      }
    ];
    setPatients(mockPatients);
  }, []);

  const filteredPatients = patients.filter(patient =>
    patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    patient.condition.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handlePatientSelect = (patient) => {
    setSelectedPatient(patient);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">My Patients</h1>
        <button className="btn btn-primary">
          Add New Patient
        </button>
      </div>

      {/* Search Bar */}
      <div className="dashboard-card">
        <input
          type="text"
          placeholder="Search patients by name or condition..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Patients List */}
        <div className="dashboard-card">
          <div className="card-header">
            <h2 className="card-title">Patients ({filteredPatients.length})</h2>
          </div>
          <div className="max-h-96 overflow-y-auto">
            {filteredPatients.map((patient) => (
              <div
                key={patient.id}
                onClick={() => handlePatientSelect(patient)}
                className={`p-4 border-b cursor-pointer hover:bg-gray-50 transition-colors ${
                  selectedPatient?.id === patient.id ? 'bg-blue-50 border-blue-200' : ''
                }`}
              >
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-medium text-gray-900">{patient.name}</h3>
                    <p className="text-sm text-gray-600">{patient.age} years, {patient.gender}</p>
                    <p className="text-sm text-gray-600">{patient.condition}</p>
                  </div>
                  <div className="text-right">
                    <span className={`inline-block px-2 py-1 text-xs rounded-full ${
                      patient.status === 'Active' 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {patient.status}
                    </span>
                    <p className="text-xs text-gray-500 mt-1">
                      Last visit: {new Date(patient.lastVisit).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Patient Details */}
        <div className="dashboard-card">
          <div className="card-header">
            <h2 className="card-title">Patient Details</h2>
          </div>
          <div className="card-content">
            {selectedPatient ? (
              <div className="space-y-4">
                <div>
                  <h3 className="text-xl font-bold text-gray-900">{selectedPatient.name}</h3>
                  <p className="text-gray-600">{selectedPatient.age} years old, {selectedPatient.gender}</p>
                </div>
                
                <div className="grid grid-cols-1 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Phone</label>
                    <p className="text-gray-900">{selectedPatient.phone}</p>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Email</label>
                    <p className="text-gray-900">{selectedPatient.email}</p>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Primary Condition</label>
                    <p className="text-gray-900">{selectedPatient.condition}</p>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Status</label>
                    <span className={`inline-block px-2 py-1 text-sm rounded-full ${
                      selectedPatient.status === 'Active' 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {selectedPatient.status}
                    </span>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Last Visit</label>
                    <p className="text-gray-900">{new Date(selectedPatient.lastVisit).toLocaleDateString()}</p>
                  </div>
                </div>

                <div className="flex space-x-2 pt-4">
                  <button className="btn btn-primary">
                    View Records
                  </button>
                  <button className="btn btn-success">
                    Schedule Appointment
                  </button>
                  <button className="btn btn-secondary">
                    Send Message
                  </button>
                </div>
              </div>
            ) : (
              <div className="text-center text-gray-500 py-8">
                <p>Select a patient to view details</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MyPatients;
