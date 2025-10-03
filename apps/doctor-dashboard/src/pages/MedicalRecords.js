import { useState } from 'react';

const MedicalRecords = () => {
  const [activePatient, setActivePatient] = useState(null);
  
  // Mock patient data
  const patients = [
    { 
      id: 1, 
      name: 'John Doe', 
      age: 35, 
      gender: 'Male',
      bloodType: 'A+',
      allergies: ['Penicillin', 'Peanuts'],
      conditions: ['Hypertension', 'Type 2 Diabetes'],
      medications: [
        { name: 'Lisinopril', dosage: '10mg', frequency: 'Once daily' },
        { name: 'Metformin', dosage: '500mg', frequency: 'Twice daily' }
      ],
      visits: [
        { 
          date: '2023-09-10', 
          reason: 'Routine Checkup', 
          diagnosis: 'Stable condition',
          notes: 'Patient reports feeling well. Blood pressure under control.',
          prescriptions: ['Continue current medications']
        },
        { 
          date: '2023-06-15', 
          reason: 'Follow-up', 
          diagnosis: 'Controlled hypertension',
          notes: 'Advised to reduce sodium intake and exercise regularly.',
          prescriptions: ['Continue Lisinopril 10mg']
        }
      ]
    },
    { 
      id: 2, 
      name: 'Jane Smith', 
      age: 28, 
      gender: 'Female',
      bloodType: 'O-',
      allergies: ['None'],
      conditions: ['Asthma'],
      medications: [
        { name: 'Albuterol', dosage: '90mcg', frequency: 'As needed' }
      ],
      visits: [
        { 
          date: '2023-09-05', 
          reason: 'Asthma symptoms', 
          diagnosis: 'Mild asthma exacerbation',
          notes: 'Prescribed short course of prednisone.',
          prescriptions: ['Prednisone 20mg for 5 days', 'Albuterol as needed']
        }
      ]
    }
  ];

  const handlePatientSelect = (patient) => {
    setActivePatient(patient);
  };

  return (
    <div className="flex h-full">
      {/* Patient List */}
      <div className="w-1/3 pr-6">
        <div className="bg-white rounded-xl shadow-sm p-4 h-full">
          <h2 className="text-lg font-semibold mb-4">Patients</h2>
          <div className="space-y-2">
            {patients.map((patient) => (
              <div 
                key={patient.id}
                onClick={() => handlePatientSelect(patient)}
                className={`p-3 rounded-lg cursor-pointer transition-colors ${
                  activePatient?.id === patient.id 
                    ? 'bg-blue-50 border border-blue-200' 
                    : 'hover:bg-gray-50 border border-transparent'
                }`}
              >
                <h3 className="font-medium">{patient.name}</h3>
                <p className="text-sm text-gray-500">
                  {patient.age} years • {patient.gender} • {patient.bloodType}
                </p>
                <div className="mt-1 flex flex-wrap gap-1">
                  {patient.conditions.map(condition => (
                    <span key={condition} className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded">
                      {condition}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Patient Details */}
      <div className="flex-1">
        {activePatient ? (
          <div className="bg-white rounded-xl shadow-sm p-6 h-full">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h1 className="text-2xl font-bold">{activePatient.name}'s Medical Records</h1>
                <div className="flex items-center mt-2 text-gray-600">
                  <span className="mr-4">Age: {activePatient.age}</span>
                  <span className="mr-4">Gender: {activePatient.gender}</span>
                  <span>Blood Type: {activePatient.bloodType}</span>
                </div>
              </div>
              <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                + Add Record
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div>
                <h3 className="font-semibold mb-2">Allergies</h3>
                <div className="bg-gray-50 p-4 rounded-lg">
                  {activePatient.allergies.length > 0 ? (
                    <ul className="list-disc pl-5 space-y-1">
                      {activePatient.allergies.map((allergy, index) => (
                        <li key={index} className="text-gray-700">{allergy}</li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-gray-500">No known allergies</p>
                  )}
                </div>
              </div>
              
              <div>
                <h3 className="font-semibold mb-2">Current Medications</h3>
                <div className="bg-gray-50 p-4 rounded-lg">
                  {activePatient.medications.length > 0 ? (
                    <div className="space-y-2">
                      {activePatient.medications.map((med, index) => (
                        <div key={index} className="p-2 bg-white rounded border">
                          <div className="font-medium">{med.name}</div>
                          <div className="text-sm text-gray-600">{med.dosage} • {med.frequency}</div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-gray-500">No current medications</p>
                  )}
                </div>
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold">Visit History</h3>
                <button className="text-sm text-blue-600 hover:text-blue-800">
                  View Full History
                </button>
              </div>
              
              <div className="space-y-4">
                {activePatient.visits.map((visit, index) => (
                  <div key={index} className="border rounded-lg overflow-hidden">
                    <div className="bg-gray-50 px-4 py-2 border-b flex justify-between items-center">
                      <span className="font-medium">{visit.date}</span>
                      <span className="text-sm text-gray-600">{visit.reason}</span>
                    </div>
                    <div className="p-4">
                      <div className="mb-3">
                        <h4 className="font-medium text-gray-700">Diagnosis:</h4>
                        <p className="text-gray-600">{visit.diagnosis}</p>
                      </div>
                      <div className="mb-3">
                        <h4 className="font-medium text-gray-700">Notes:</h4>
                        <p className="text-gray-600">{visit.notes}</p>
                      </div>
                      <div>
                        <h4 className="font-medium text-gray-700">Prescriptions:</h4>
                        <ul className="list-disc pl-5 mt-1">
                          {visit.prescriptions.map((prescription, i) => (
                            <li key={i} className="text-gray-600">{prescription}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="flex items-center justify-center h-full bg-gray-50 rounded-xl">
            <div className="text-center p-8">
              <div className="text-5xl mb-4">👨‍⚕️</div>
              <h3 className="text-lg font-medium text-gray-700 mb-2">Select a patient</h3>
              <p className="text-gray-500">Choose a patient from the list to view their medical records</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MedicalRecords;
