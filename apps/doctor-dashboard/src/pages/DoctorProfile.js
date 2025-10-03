import { useState } from 'react';

const DoctorProfile = () => {
  // Mock doctor data
  const [doctor, setDoctor] = useState({
    name: 'Dr. Sarah Johnson',
    email: 'sarah.johnson@healthcare.com',
    phone: '(555) 123-4567',
    specialization: 'Cardiology',
    licenseNumber: 'MD12345678',
    experience: '12 years',
    biography: 'Board-certified cardiologist with extensive experience in non-invasive cardiology and preventive care.',
    education: [
      { degree: 'MD', institution: 'Harvard Medical School', year: '2010' },
      { degree: 'Residency in Internal Medicine', institution: 'Massachusetts General Hospital', year: '2013' },
      { degree: 'Fellowship in Cardiology', institution: 'Johns Hopkins Hospital', year: '2016' }
    ],
    workingHours: {
      monday: { start: '09:00', end: '17:00' },
      tuesday: { start: '09:00', end: '17:00' },
      wednesday: { start: '09:00', end: '12:00' },
      thursday: { start: '09:00', end: '17:00' },
      friday: { start: '09:00', end: '16:00' },
      saturday: 'Closed',
      sunday: 'Closed'
    },
    address: '123 Healthcare Ave, Suite 456, Boston, MA 02115',
    hospitalAffiliation: 'Boston General Hospital'
  });

  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({ ...doctor });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleWorkingHoursChange = (day, field, value) => {
    setFormData(prev => ({
      ...prev,
      workingHours: {
        ...prev.workingHours,
        [day]: {
          ...prev.workingHours[day],
          [field]: value
        }
      }
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setDoctor(formData);
    setIsEditing(false);
    // In a real app, you would save this to your backend
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-800">My Profile</h1>
        <button 
          onClick={() => isEditing ? setIsEditing(false) : setIsEditing(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
        >
          {isEditing ? 'Cancel' : 'Edit Profile'}
        </button>
      </div>

      {!isEditing ? (
        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="flex flex-col md:flex-row gap-8">
            <div className="md:w-1/3">
              <div className="w-40 h-40 rounded-full bg-gray-200 flex items-center justify-center text-4xl text-gray-400 mb-4">
                👩‍⚕️
              </div>
              <h2 className="text-xl font-semibold">{doctor.name}</h2>
              <p className="text-blue-600">{doctor.specialization}</p>
              <p className="text-gray-500 mt-2">{doctor.hospitalAffiliation}</p>
              
              <div className="mt-6 space-y-2">
                <p className="flex items-center text-gray-700">
                  <span className="w-5 mr-2">📧</span>
                  {doctor.email}
                </p>
                <p className="flex items-center text-gray-700">
                  <span className="w-5 mr-2">📱</span>
                  {doctor.phone}
                </p>
                <p className="flex items-center text-gray-700">
                  <span className="w-5 mr-2">🏥</span>
                  {doctor.licenseNumber}
                </p>
                <p className="flex items-center text-gray-700">
                  <span className="w-5 mr-2">📍</span>
                  {doctor.address}
                </p>
              </div>
            </div>

            <div className="md:w-2/3 space-y-8">
              <div>
                <h3 className="text-lg font-semibold mb-3">Biography</h3>
                <p className="text-gray-700">{doctor.biography}</p>
              </div>

              <div>
                <h3 className="text-lg font-semibold mb-3">Working Hours</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {Object.entries(doctor.workingHours).map(([day, hours]) => (
                    <div key={day} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                      <span className="capitalize font-medium">{day}:</span>
                      {typeof hours === 'string' ? (
                        <span className="text-gray-600">{hours}</span>
                      ) : (
                        <span className="text-gray-600">{hours.start} - {hours.end}</span>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold mb-3">Education</h3>
                <div className="space-y-4">
                  {doctor.education.map((edu, index) => (
                    <div key={index} className="p-4 border rounded-lg">
                      <div className="font-medium">{edu.degree}</div>
                      <div className="text-gray-600">{edu.institution}</div>
                      <div className="text-sm text-gray-500">{edu.year}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-sm p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Specialization</label>
              <input
                type="text"
                name="specialization"
                value={formData.specialization}
                onChange={handleInputChange}
                className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Biography</label>
              <textarea
                name="biography"
                value={formData.biography}
                onChange={handleInputChange}
                rows="3"
                className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-3">Working Hours</label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {Object.entries(formData.workingHours).map(([day, hours]) => (
                  <div key={day} className="p-3 bg-gray-50 rounded-lg">
                    <div className="flex justify-between items-center mb-2">
                      <span className="capitalize font-medium">{day}</span>
                      {day !== 'saturday' && day !== 'sunday' && (
                        <div className="flex items-center space-x-2">
                          <input
                            type="time"
                            value={hours.start || ''}
                            onChange={(e) => handleWorkingHoursChange(day, 'start', e.target.value)}
                            className="p-1 border rounded"
                          />
                          <span>-</span>
                          <input
                            type="time"
                            value={hours.end || ''}
                            onChange={(e) => handleWorkingHoursChange(day, 'end', e.target.value)}
                            className="p-1 border rounded"
                          />
                        </div>
                      )}
                      {(day === 'saturday' || day === 'sunday') && (
                        <select
                          value={hours}
                          onChange={(e) => setFormData(prev => ({
                            ...prev,
                            workingHours: { ...prev.workingHours, [day]: e.target.value }
                          }))}
                          className="p-1 border rounded"
                        >
                          <option>Closed</option>
                          <option>Open</option>
                        </select>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          <div className="flex justify-end space-x-3 pt-4 border-t">
            <button
              type="button"
              onClick={() => setIsEditing(false)}
              className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              Save Changes
            </button>
          </div>
        </form>
      )}
    </div>
  );
};

export default DoctorProfile;
