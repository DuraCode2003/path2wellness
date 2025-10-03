// Temporary Local User Creation (Fallback Solution)
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Create a temporary JSON file with demo users
const demoUsers = [
  {
    _id: "demo_patient_001",
    name: "Demo Patient",
    email: "patient@demo.com",
    password: "$2a$10$demo.hash.for.demo123", // Represents hashed "demo123"
    role: "patient",
    department: "General",
    phone: "+1234567890",
    createdAt: new Date().toISOString()
  },
  {
    _id: "demo_doctor_001", 
    name: "Dr. Demo Doctor",
    email: "doctor@demo.com",
    password: "$2a$10$demo.hash.for.demo123", // Represents hashed "demo123"
    role: "doctor",
    department: "General",
    phone: "+1234567891",
    specialization: "General Medicine",
    licenseNumber: "MD12345",
    createdAt: new Date().toISOString()
  },
  {
    _id: "demo_admin_001",
    name: "Demo Administrator", 
    email: "admin@demo.com",
    password: "$2a$10$demo.hash.for.demo123", // Represents hashed "demo123"
    role: "admin",
    department: "Administration",
    phone: "+1234567892",
    createdAt: new Date().toISOString()
  }
];

// Save to temporary file
const tempFile = path.join(__dirname, 'temp-users.json');
fs.writeFileSync(tempFile, JSON.stringify(demoUsers, null, 2));

console.log('✅ Temporary demo users created in:', tempFile);
console.log('\n🎯 Demo Credentials:');
console.log('👤 Patient: patient@demo.com / demo123');
console.log('👨‍⚕️ Doctor: doctor@demo.com / demo123'); 
console.log('👨‍💼 Admin: admin@demo.com / demo123');

console.log('\n🔧 MongoDB Atlas Fix Required:');
console.log('1. Go to https://cloud.mongodb.com');
console.log('2. Navigate to Network Access');
console.log('3. Click "Add IP Address"');
console.log('4. Enter: 0.0.0.0/0 (allows all IPs for development)');
console.log('5. Save and wait 2-3 minutes for changes to apply');
console.log('6. Ensure your cluster is not paused');

export { demoUsers };
