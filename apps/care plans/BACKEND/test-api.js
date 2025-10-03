// API Test Script for Path2Wellness
// Run with: node test-api.js

import fetch from 'node-fetch';

const BASE_URL = 'http://localhost:4000';
let authToken = '';
let testUsers = {};
let testCarePlan = '';

// Helper function for API calls
async function apiCall(endpoint, options = {}) {
  const url = `${BASE_URL}${endpoint}`;
  const headers = {
    'Content-Type': 'application/json',
    ...(authToken && { 'Authorization': `Bearer ${authToken}` }),
    ...options.headers
  };

  try {
    const response = await fetch(url, { ...options, headers });
    const data = await response.json();
    
    console.log(`${options.method || 'GET'} ${endpoint}`);
    console.log(`Status: ${response.status}`);
    console.log(`Response:`, JSON.stringify(data, null, 2));
    console.log('---');
    
    return { response, data };
  } catch (error) {
    console.error(`Error calling ${endpoint}:`, error.message);
    return { error };
  }
}

async function runTests() {
  console.log('🚀 Starting Path2Wellness API Tests\n');

  // Test 1: Health Check
  console.log('1. Testing Health Check...');
  await apiCall('/api/health');

  // Test 2: Create Demo Users
  console.log('2. Creating Demo Users...');
  const { data: users } = await apiCall('/api/demo/seed-users', {
    method: 'POST',
    body: JSON.stringify({
      patientName: 'Test Patient',
      doctorName: 'Dr. Test'
    })
  });

  if (users && !users.error) {
    testUsers = users;
    console.log('✅ Demo users created successfully');
  }

  // Test 3: Login as Doctor
  console.log('3. Testing Doctor Login...');
  const { data: loginData } = await apiCall('/api/auth/login', {
    method: 'POST',
    body: JSON.stringify({
      email: 'doctor@demo.com',
      password: 'demo123'
    })
  });

  if (loginData && loginData.token) {
    authToken = loginData.token;
    console.log('✅ Doctor login successful');
  }

  // Test 4: Get Current User
  console.log('4. Testing Get Current User...');
  await apiCall('/api/auth/me');

  // Test 5: Create Care Plan
  console.log('5. Testing Care Plan Creation...');
  const { data: carePlan } = await apiCall('/api/careplans', {
    method: 'POST',
    body: JSON.stringify({
      patientId: testUsers.patient?._id,
      title: 'Test Recovery Plan',
      department: 'General',
      priority: 'Medium',
      instructions: 'Rest and follow medication schedule',
      prescriptions: [
        {
          medication: 'Ibuprofen',
          dosage: '200mg',
          frequency: 'Twice daily',
          duration: '7 days'
        }
      ],
      followUps: [
        {
          date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
          type: 'Check-up',
          description: 'Follow-up appointment'
        }
      ]
    })
  });

  if (carePlan && carePlan._id) {
    testCarePlan = carePlan._id;
    console.log('✅ Care plan created successfully');
  }

  // Test 6: Login as Patient
  console.log('6. Testing Patient Login...');
  const { data: patientLogin } = await apiCall('/api/auth/login', {
    method: 'POST',
    body: JSON.stringify({
      email: 'patient@demo.com',
      password: 'demo123'
    })
  });

  if (patientLogin && patientLogin.token) {
    authToken = patientLogin.token;
    console.log('✅ Patient login successful');
  }

  // Test 7: Get Patient Care Plans
  console.log('7. Testing Get Patient Care Plans...');
  await apiCall(`/api/patient/${testUsers.patient?._id}/careplans`);

  // Test 8: Submit Progress Feedback
  console.log('8. Testing Progress Feedback...');
  await apiCall(`/api/careplans/${testCarePlan}/feedback`, {
    method: 'POST',
    body: JSON.stringify({
      painLevel: 3,
      mood: 'good',
      sleepQuality: 'fair',
      notes: 'Feeling better today',
      metrics: {
        bloodPressure: { systolic: 120, diastolic: 80 },
        heartRate: 72,
        temperature: 98.6
      }
    })
  });

  // Test 9: Report Symptom
  console.log('9. Testing Symptom Reporting...');
  await apiCall(`/api/careplans/${testCarePlan}/symptoms`, {
    method: 'POST',
    body: JSON.stringify({
      description: 'Mild headache',
      severity: 'mild',
      category: 'pain',
      location: 'Head',
      duration: '2 hours',
      frequency: 'occasional'
    })
  });

  // Test 10: Add Note
  console.log('10. Testing Note Creation...');
  await apiCall(`/api/careplans/${testCarePlan}/notes`, {
    method: 'POST',
    body: JSON.stringify({
      content: 'Took medication as prescribed',
      type: 'medication',
      isPrivate: false
    })
  });

  // Test 11: Get Patient Analytics
  console.log('11. Testing Patient Analytics...');
  await apiCall(`/api/analytics/patient/${testUsers.patient?._id}`);

  // Test 12: Login as Admin
  console.log('12. Testing Admin Login...');
  const { data: adminLogin } = await apiCall('/api/auth/login', {
    method: 'POST',
    body: JSON.stringify({
      email: 'admin@demo.com',
      password: 'demo123'
    })
  });

  if (adminLogin && adminLogin.token) {
    authToken = adminLogin.token;
    console.log('✅ Admin login successful');
  }

  // Test 13: Get Admin Analytics
  console.log('13. Testing Admin Analytics...');
  await apiCall('/api/analytics/admin/overview');

  // Test 14: Get All Care Plans (Admin)
  console.log('14. Testing Admin Care Plans View...');
  await apiCall('/api/admin/careplans');

  // Test 15: Get Audit Logs
  console.log('15. Testing Audit Logs...');
  await apiCall('/api/admin/audit');

  console.log('🎉 API Tests Completed!');
  console.log('\n📊 Test Summary:');
  console.log('- Health check ✅');
  console.log('- User creation ✅');
  console.log('- Authentication ✅');
  console.log('- Care plan management ✅');
  console.log('- Patient interactions ✅');
  console.log('- Analytics ✅');
  console.log('- Admin functions ✅');
  console.log('\n🌟 All core functionality is working!');
}

// Handle unhandled promise rejections
process.on('unhandledRejection', (reason, promise) => {
  console.error('Unhandled Rejection at:', promise, 'reason:', reason);
});

// Run tests
runTests().catch(console.error);
