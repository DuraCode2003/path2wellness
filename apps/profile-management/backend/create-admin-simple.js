import mongoose from 'mongoose';
import Admin from './models/Admin.js';
import dotenv from 'dotenv';

dotenv.config();

const createAdmin = async () => {
  try {
    // Connect to local MongoDB without authentication
    await mongoose.connect('mongodb://localhost:27017/profileManagementDB');
    console.log('✅ Connected to MongoDB');

    // Check if admin exists
    const existingAdmin = await Admin.findOne({ username: 'admin' });
    if (existingAdmin) {
      console.log('✅ Admin already exists');
      await mongoose.disconnect();
      return;
    }

    // Create admin user
    const admin = await Admin.create({
      username: 'admin',
      email: 'admin@path2wellness.com',
      password: 'Admin123!@#',
      role: 'admin',
      firstName: 'System',
      lastName: 'Administrator'
    });

    console.log('✅ Admin created successfully:', admin._id);
    await mongoose.disconnect();
    console.log('✅ Database connection closed');
    
  } catch (error) {
    console.error('❌ Error:', error.message);
    await mongoose.disconnect();
  }
};

createAdmin();
