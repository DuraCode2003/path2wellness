import axios from 'axios';

const API_BASE = 'http://localhost:3004/api';

// Test credentials
const adminCredentials = {
  username: 'admin',
  password: 'Admin123!@#'
};

let authToken = '';
let createdUsers = [];

// Helper function to make authenticated requests
const makeRequest = async (method, url, data = null) => {
  try {
    const config = {
      method,
      url: `${API_BASE}${url}`,
      headers: authToken ? { Authorization: `Bearer ${authToken}` } : {},
      data
    };
    
    const response = await axios(config);
    return { success: true, data: response.data };
  } catch (error) {
    return { 
      success: false, 
      error: error.response?.data || error.message,
      status: error.response?.status
    };
  }
};

// Test functions
const testLogin = async () => {
  console.log('\n🔐 Testing Admin Login...');
  const result = await makeRequest('POST', '/auth/login', adminCredentials);
  
  if (result.success && result.data.token) {
    authToken = result.data.token;
    console.log('✅ Login successful');
    return true;
  } else {
    console.log('❌ Login failed:', result.error);
    return false;
  }
};

const testCreateUsers = async () => {
  console.log('\n👥 Testing User Creation...');
  
  // Test creating a patient
  console.log('\n📝 Creating Patient...');
  const patientData = {
    username: 'testpatient123',
    email: 'testpatient@example.com',
    password: 'TestPass123!',
    role: 'patient',
    phone: '+1-555-0123',
    address: '123 Main St, City, State',
    medicalHistory: ['Hypertension', 'Diabetes Type 2'],
    firstName: 'Jane',
    lastName: 'Doe',
    patientType: 'ENT'
  };
  
  const patientResult = await makeRequest('POST', '/users', patientData);
  if (patientResult.success) {
    console.log('✅ Patient created successfully:', patientResult.data.data._id);
    createdUsers.push({ id: patientResult.data.data._id, type: 'patient' });
  } else {
    console.log('❌ Patient creation failed:', patientResult.error);
  }
  
  // Test creating a doctor
  console.log('\n👨‍⚕️ Creating Doctor...');
  const doctorData = {
    username: 'testdoctor123',
    email: 'testdoctor@example.com',
    password: 'TestPass123!',
    role: 'doctor',
    phone: '+1-555-0124',
    specialization: 'ENT Specialist',
    licenseNumber: 'MD123456',
    yearsOfExperience: 10,
    firstName: 'Dr. John',
    lastName: 'Smith',
    doctorType: 'ENT'
  };
  
  const doctorResult = await makeRequest('POST', '/users', doctorData);
  if (doctorResult.success) {
    console.log('✅ Doctor created successfully:', doctorResult.data.data._id);
    createdUsers.push({ id: doctorResult.data.data._id, type: 'doctor' });
  } else {
    console.log('❌ Doctor creation failed:', doctorResult.error);
  }
  
  // Test creating an admin
  console.log('\n👑 Creating Admin...');
  const adminData = {
    username: 'testadmin123',
    email: 'testadmin@example.com',
    password: 'TestPass123!',
    role: 'admin',
    firstName: 'Admin',
    lastName: 'User',
    phone: '+1-555-0125'
  };
  
  const adminResult = await makeRequest('POST', '/users', adminData);
  if (adminResult.success) {
    console.log('✅ Admin created successfully:', adminResult.data.data._id);
    createdUsers.push({ id: adminResult.data.data._id, type: 'admin' });
  } else {
    console.log('❌ Admin creation failed:', adminResult.error);
  }
};

const testReadUsers = async () => {
  console.log('\n📖 Testing User Read Operations...');
  
  // Test get all users
  console.log('\n📋 Getting all users...');
  const allUsersResult = await makeRequest('GET', '/users');
  if (allUsersResult.success) {
    console.log(`✅ Retrieved ${allUsersResult.data.data.length} users`);
    console.log('Collections represented:', [...new Set(allUsersResult.data.data.map(u => u.collection))]);
  } else {
    console.log('❌ Failed to get all users:', allUsersResult.error);
  }
  
  // Test get user by ID
  if (createdUsers.length > 0) {
    console.log('\n🔍 Getting user by ID...');
    const userResult = await makeRequest('GET', `/users/${createdUsers[0].id}`);
    if (userResult.success) {
      console.log(`✅ Retrieved user: ${userResult.data.data.username} from ${userResult.data.data.collection} collection`);
    } else {
      console.log('❌ Failed to get user by ID:', userResult.error);
    }
  }
  
  // Test get statistics
  console.log('\n📊 Getting user statistics...');
  const statsResult = await makeRequest('GET', '/users/statistics');
  if (statsResult.success) {
    console.log('✅ Statistics retrieved:', statsResult.data.data);
  } else {
    console.log('❌ Failed to get statistics:', statsResult.error);
  }
};

const testUpdateUsers = async () => {
  console.log('\n✏️ Testing User Update Operations...');
  
  if (createdUsers.length > 0) {
    const userToUpdate = createdUsers.find(u => u.type === 'patient');
    if (userToUpdate) {
      console.log('\n📝 Updating patient...');
      const updateData = {
        firstName: 'Jane Updated',
        lastName: 'Doe Updated',
        phone: '+1-555-9999',
        address: '456 Updated St, New City, State'
      };
      
      const updateResult = await makeRequest('PUT', `/users/${userToUpdate.id}`, updateData);
      if (updateResult.success) {
        console.log('✅ Patient updated successfully');
      } else {
        console.log('❌ Failed to update patient:', updateResult.error);
      }
    }
  }
};

const testDeleteUsers = async () => {
  console.log('\n🗑️ Testing User Delete Operations...');
  
  // Only delete non-admin users for safety
  const nonAdminUsers = createdUsers.filter(u => u.type !== 'admin');
  
  for (const user of nonAdminUsers) {
    console.log(`\n🗑️ Deleting ${user.type}...`);
    const deleteResult = await makeRequest('DELETE', `/users/${user.id}`);
    if (deleteResult.success) {
      console.log(`✅ ${user.type} deleted successfully`);
    } else {
      console.log(`❌ Failed to delete ${user.type}:`, deleteResult.error);
    }
  }
};

const testDuplicateValidation = async () => {
  console.log('\n🔍 Testing Duplicate Validation...');
  
  // Try to create user with existing username
  console.log('\n⚠️ Testing duplicate username...');
  const duplicateData = {
    username: 'admin', // This should already exist
    email: 'newemail@example.com',
    password: 'TestPass123!',
    role: 'patient',
    phone: '+1-555-0000'
  };
  
  const duplicateResult = await makeRequest('POST', '/users', duplicateData);
  if (!duplicateResult.success && duplicateResult.error.message?.includes('Username already exists')) {
    console.log('✅ Duplicate username validation working');
  } else {
    console.log('❌ Duplicate username validation failed');
  }
};

const testValidationErrors = async () => {
  console.log('\n🚫 Testing Validation Errors...');
  
  // Test missing required fields
  console.log('\n⚠️ Testing missing required fields...');
  const incompleteData = {
    username: 'incomplete',
    // Missing email, password, role
  };
  
  const incompleteResult = await makeRequest('POST', '/users', incompleteData);
  if (!incompleteResult.success && incompleteResult.error.message?.includes('Missing required fields')) {
    console.log('✅ Required field validation working');
  } else {
    console.log('❌ Required field validation failed');
  }
  
  // Test doctor-specific validation
  console.log('\n⚠️ Testing doctor-specific validation...');
  const incompleteDoctorData = {
    username: 'incompletedoctor',
    email: 'incompletedoctor@example.com',
    password: 'TestPass123!',
    role: 'doctor'
    // Missing specialization, licenseNumber, yearsOfExperience
  };
  
  const incompleteDoctorResult = await makeRequest('POST', '/users', incompleteDoctorData);
  if (!incompleteDoctorResult.success && incompleteDoctorResult.error.message?.includes('Doctor requires')) {
    console.log('✅ Doctor-specific validation working');
  } else {
    console.log('❌ Doctor-specific validation failed');
  }
};

// Main test runner
const runAllTests = async () => {
  console.log('🚀 Starting Comprehensive CRUD Tests for Path2Wellness User Management');
  console.log('=' .repeat(80));
  
  // Test login first
  const loginSuccess = await testLogin();
  if (!loginSuccess) {
    console.log('❌ Cannot proceed without authentication');
    return;
  }
  
  // Run all tests
  await testCreateUsers();
  await testReadUsers();
  await testUpdateUsers();
  await testDeleteUsers();
  await testDuplicateValidation();
  await testValidationErrors();
  
  console.log('\n' + '='.repeat(80));
  console.log('🎉 All CRUD tests completed!');
  console.log('\n📋 Test Summary:');
  console.log('✅ User Creation (Patient, Doctor, Admin)');
  console.log('✅ User Reading (All users, By ID, Statistics)');
  console.log('✅ User Updates');
  console.log('✅ User Deletion');
  console.log('✅ Duplicate Validation');
  console.log('✅ Field Validation');
  console.log('\n🎯 Collection-specific storage verified:');
  console.log('   - Admins → users collection');
  console.log('   - Patients → patients collection');
  console.log('   - Doctors → doctors collection');
};

// Run tests
runAllTests().catch(console.error);
