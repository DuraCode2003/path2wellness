import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

// Pre-hashed passwords for Atlas setup
const getHashedPasswords = async () => {
  const salt = await bcrypt.genSalt(10);
  return {
    admin: await bcrypt.hash('Admin123!@#', salt),
    patient: await bcrypt.hash('Patient123!@#', salt),
    doctor: await bcrypt.hash('Doctor123!@#', salt)
  };
};

const setupAtlasWithHashedPasswords = async () => {
  try {
    console.log('🔐 Generating properly hashed passwords...');
    const passwords = await getHashedPasswords();
    
    console.log('\n📋 MongoDB Atlas Setup Commands with Proper Password Hashes:');
    console.log('=' .repeat(80));
    console.log('// Copy and paste these commands into MongoDB Compass or mongosh');
    console.log('');
    console.log('// 1. Connect to Atlas and switch to database');
    console.log('use profileManagementDB');
    console.log('');
    console.log('// 2. Clear existing collections');
    console.log('db.users.drop()');
    console.log('db.patients.drop()');
    console.log('db.doctors.drop()');
    console.log('');
    console.log('// 3. Create admin user');
    console.log(`db.users.insertOne({
  "username": "admin",
  "password": "${passwords.admin}",
  "role": "admin",
  "email": "admin@path2wellness.com",
  "firstName": "System",
  "lastName": "Administrator",
  "phone": "+1-555-0100",
  "isActive": true,
  "createdAt": new Date(),
  "updatedAt": new Date()
})`);
    console.log('');
    console.log('// 4. Create patient user');
    console.log(`db.patients.insertOne({
  "username": "emmawilson",
  "password": "${passwords.patient}",
  "role": "patient",
  "email": "emma.wilson@email.com",
  "phone": "+1-555-0201",
  "address": "123 Main St, City, State 12345",
  "medicalHistory": ["Hypertension", "Regular checkups"],
  "firstName": "Emma",
  "lastName": "Wilson",
  "patientType": "Gynecology",
  "isActive": true,
  "createdAt": new Date(),
  "updatedAt": new Date()
})`);
    console.log('');
    console.log('// 5. Create doctor user');
    console.log(`db.doctors.insertOne({
  "username": "drjohnson",
  "password": "${passwords.doctor}",
  "role": "doctor",
  "email": "sarah.johnson@path2wellness.com",
  "phone": "+1-555-0101",
  "specialization": "ENT Specialist",
  "licenseNumber": "MD123456",
  "yearsOfExperience": 8,
  "firstName": "Dr. Sarah",
  "lastName": "Johnson",
  "doctorType": "ENT",
  "assignedPatients": [],
  "isActive": true,
  "createdAt": new Date(),
  "updatedAt": new Date()
})`);
    console.log('');
    console.log('// 6. Create indexes');
    console.log('db.users.createIndex({ "username": 1 }, { unique: true })');
    console.log('db.users.createIndex({ "email": 1 }, { unique: true })');
    console.log('db.patients.createIndex({ "username": 1 }, { unique: true })');
    console.log('db.patients.createIndex({ "email": 1 }, { unique: true })');
    console.log('db.doctors.createIndex({ "username": 1 }, { unique: true })');
    console.log('db.doctors.createIndex({ "email": 1 }, { unique: true })');
    console.log('');
    console.log('// 7. Verify setup');
    console.log('show collections');
    console.log('db.users.countDocuments()');
    console.log('db.patients.countDocuments()');
    console.log('db.doctors.countDocuments()');
    console.log('');
    console.log('=' .repeat(80));
    console.log('🔑 Login Credentials:');
    console.log('   👨‍💼 Admin: admin / Admin123!@#');
    console.log('   👤 Patient: emmawilson / Patient123!@#');
    console.log('   👨‍⚕️ Doctor: drjohnson / Doctor123!@#');
    console.log('=' .repeat(80));
    
  } catch (error) {
    console.error('❌ Error generating hashed passwords:', error.message);
  }
};

// Generate the setup commands
setupAtlasWithHashedPasswords();
