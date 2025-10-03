// Demo User Seeder for Path2Wellness
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';
import { User } from './models/index.js';

dotenv.config();

const seedDemoUsers = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/path2wellness');
    console.log('Connected to MongoDB');

    // Check if demo users already exist
    const existingUsers = await User.find({
      email: { $in: ['patient@demo.com', 'doctor@demo.com', 'admin@demo.com'] }
    });

    if (existingUsers.length > 0) {
      console.log('Demo users already exist. Updating passwords...');
      
      // Update existing users with correct password
      for (const user of existingUsers) {
        const hashedPassword = await bcrypt.hash('demo123', 10);
        await User.findByIdAndUpdate(user._id, { password: hashedPassword });
        console.log(`Updated password for ${user.email}`);
      }
    } else {
      console.log('Creating demo users...');
      
      // Create demo users
      const demoUsers = [
        {
          name: 'Demo Patient',
          email: 'patient@demo.com',
          password: await bcrypt.hash('demo123', 10),
          role: 'patient',
          phone: '+1234567890',
          department: 'General'
        },
        {
          name: 'Dr. Demo Doctor',
          email: 'doctor@demo.com',
          password: await bcrypt.hash('demo123', 10),
          role: 'doctor',
          phone: '+1234567891',
          department: 'General',
          specialization: 'General Medicine',
          licenseNumber: 'MD12345'
        },
        {
          name: 'Demo Administrator',
          email: 'admin@demo.com',
          password: await bcrypt.hash('demo123', 10),
          role: 'admin',
          phone: '+1234567892',
          department: 'Administration'
        }
      ];

      await User.insertMany(demoUsers);
      console.log('Demo users created successfully!');
    }

    console.log('\n✅ Demo accounts ready:');
    console.log('Patient: patient@demo.com / demo123');
    console.log('Doctor: doctor@demo.com / demo123');
    console.log('Admin: admin@demo.com / demo123');

  } catch (error) {
    console.error('Error seeding demo users:', error);
  } finally {
    await mongoose.disconnect();
    console.log('\nDisconnected from MongoDB');
    process.exit(0);
  }
};

// Run the seeder
seedDemoUsers();
