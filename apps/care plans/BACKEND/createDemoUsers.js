// Simple Demo User Creator - Run this once to fix login issues
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';

dotenv.config();

// Simple User model for seeding
const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String,
  role: { type: String, enum: ['patient', 'doctor', 'admin'] },
  department: String,
  phone: String,
  specialization: String,
  licenseNumber: String
}, { timestamps: true });

const User = mongoose.model('User', userSchema);

async function createDemoUsers() {
  try {
    console.log('🔌 Connecting to MongoDB...');
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/path2wellness');
    console.log('✅ Connected to MongoDB');

    // Delete existing demo users first
    await User.deleteMany({ 
      email: { $in: ['patient@demo.com', 'doctor@demo.com', 'admin@demo.com'] }
    });
    console.log('🗑️  Cleared existing demo users');

    // Create new demo users
    const demoUsers = [
      {
        name: 'Demo Patient',
        email: 'patient@demo.com',
        password: await bcrypt.hash('demo123', 10),
        role: 'patient',
        department: 'General',
        phone: '+1234567890'
      },
      {
        name: 'Dr. Demo Doctor',
        email: 'doctor@demo.com',
        password: await bcrypt.hash('demo123', 10),
        role: 'doctor',
        department: 'General',
        phone: '+1234567891',
        specialization: 'General Medicine',
        licenseNumber: 'MD12345'
      },
      {
        name: 'Demo Administrator',
        email: 'admin@demo.com',
        password: await bcrypt.hash('demo123', 10),
        role: 'admin',
        department: 'Administration',
        phone: '+1234567892'
      }
    ];

    const createdUsers = await User.insertMany(demoUsers);
    console.log(`✅ Created ${createdUsers.length} demo users successfully!`);
    
    console.log('\n🎯 Demo Accounts Ready:');
    console.log('👤 Patient: patient@demo.com / demo123');
    console.log('👨‍⚕️ Doctor: doctor@demo.com / demo123');
    console.log('👨‍💼 Admin: admin@demo.com / demo123');
    
  } catch (error) {
    console.error('❌ Error creating demo users:', error.message);
  } finally {
    await mongoose.disconnect();
    console.log('\n🔌 Disconnected from MongoDB');
  }
}

createDemoUsers();
