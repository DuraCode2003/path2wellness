import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';

dotenv.config();

const setupAtlasDatabase = async () => {
  try {
    console.log('🚀 Setting up Path2Wellness Atlas Database...');
    console.log('=' .repeat(60));
    
    // Connect to MongoDB Atlas
    const atlasUri = 'mongodb+srv://durankakalpana29_db_user:Y4v5Gn6XCsI0IyU2@path2wellness.qdqlijd.mongodb.net/profileManagementDB?retryWrites=true&w=majority&appName=path2wellness';
    console.log('🔗 Connecting to MongoDB Atlas...');
    
    await mongoose.connect(atlasUri);
    console.log('✅ Connected to MongoDB Atlas');
    
    const db = mongoose.connection.db;
    
    // Hash passwords properly
    console.log('🔐 Hashing passwords...');
    const salt = await bcrypt.genSalt(10);
    const adminPassword = await bcrypt.hash('Admin123!@#', salt);
    const patientPassword = await bcrypt.hash('Patient123!@#', salt);
    const doctorPassword = await bcrypt.hash('Doctor123!@#', salt);
    
    // Clear existing collections
    console.log('🧹 Clearing existing collections...');
    try {
      await db.collection('users').deleteMany({});
      await db.collection('patients').deleteMany({});
      await db.collection('doctors').deleteMany({});
    } catch (clearError) {
      console.log('⚠️ Collections may not exist yet, continuing...');
    }
    
    // Create admin user in users collection
    console.log('👨‍💼 Creating admin user...');
    const adminResult = await db.collection('users').insertOne({
      username: "admin",
      password: adminPassword,
      role: "admin",
      email: "admin@path2wellness.com",
      firstName: "System",
      lastName: "Administrator",
      phone: "+1-555-0100",
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date()
    });
    console.log('✅ Admin created with ID:', adminResult.insertedId);
    
    // Create patient in patients collection
    console.log('👤 Creating patient user...');
    const patientResult = await db.collection('patients').insertOne({
      username: "emmawilson",
      password: patientPassword,
      role: "patient",
      email: "emma.wilson@email.com",
      phone: "+1-555-0201",
      address: "123 Main St, City, State 12345",
      medicalHistory: ["Hypertension", "Regular checkups"],
      firstName: "Emma",
      lastName: "Wilson",
      patientType: "Gynecology",
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date()
    });
    console.log('✅ Patient created with ID:', patientResult.insertedId);
    
    // Create doctor in doctors collection
    console.log('👨‍⚕️ Creating doctor user...');
    const doctorResult = await db.collection('doctors').insertOne({
      username: "drjohnson",
      password: doctorPassword,
      role: "doctor",
      email: "sarah.johnson@path2wellness.com",
      phone: "+1-555-0101",
      specialization: "ENT Specialist",
      licenseNumber: "MD123456",
      yearsOfExperience: 8,
      firstName: "Dr. Sarah",
      lastName: "Johnson",
      doctorType: "ENT",
      assignedPatients: [],
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date()
    });
    console.log('✅ Doctor created with ID:', doctorResult.insertedId);
    
    // Create indexes for performance and uniqueness
    console.log('📊 Creating database indexes...');
    try {
      await db.collection('users').createIndex({ "username": 1 }, { unique: true });
      await db.collection('users').createIndex({ "email": 1 }, { unique: true });
      await db.collection('patients').createIndex({ "username": 1 }, { unique: true });
      await db.collection('patients').createIndex({ "email": 1 }, { unique: true });
      await db.collection('doctors').createIndex({ "username": 1 }, { unique: true });
      await db.collection('doctors').createIndex({ "email": 1 }, { unique: true });
      console.log('✅ Indexes created successfully');
    } catch (indexError) {
      console.log('⚠️ Some indexes may already exist:', indexError.message);
    }
    
    // Verify setup
    console.log('\n📋 Verifying database setup...');
    const collections = await db.listCollections().toArray();
    console.log('📁 Collections:', collections.map(c => c.name).join(', '));
    
    const userCount = await db.collection('users').countDocuments();
    const patientCount = await db.collection('patients').countDocuments();
    const doctorCount = await db.collection('doctors').countDocuments();
    
    console.log(`✅ Users collection: ${userCount} documents`);
    console.log(`✅ Patients collection: ${patientCount} documents`);
    console.log(`✅ Doctors collection: ${doctorCount} documents`);
    
    // Test authentication by finding users (without passwords)
    console.log('\n🔍 Sample data verification:');
    const adminUser = await db.collection('users').findOne({username: "admin"}, {projection: {password: 0}});
    const patientUser = await db.collection('patients').findOne({username: "emmawilson"}, {projection: {password: 0}});
    const doctorUser = await db.collection('doctors').findOne({username: "drjohnson"}, {projection: {password: 0}});
    
    console.log('👨‍💼 Admin:', adminUser ? `${adminUser.firstName} ${adminUser.lastName} (${adminUser.email})` : 'Not found');
    console.log('👤 Patient:', patientUser ? `${patientUser.firstName} ${patientUser.lastName} (${patientUser.email})` : 'Not found');
    console.log('👨‍⚕️ Doctor:', doctorUser ? `${doctorUser.firstName} ${doctorUser.lastName} (${doctorUser.email})` : 'Not found');
    
    console.log('\n🎉 Atlas Database setup completed successfully!');
    console.log('=' .repeat(60));
    console.log('🔑 Login Credentials:');
    console.log('   👨‍💼 Admin: admin / Admin123!@#');
    console.log('   👤 Patient: emmawilson / Patient123!@#');
    console.log('   👨‍⚕️ Doctor: drjohnson / Doctor123!@#');
    console.log('=' .repeat(60));
    console.log('🌐 Atlas Cluster: path2wellness.qdqlijd.mongodb.net');
    console.log('📊 Database: profileManagementDB');
    console.log('=' .repeat(60));
    
    await mongoose.disconnect();
    console.log('✅ Database connection closed');
    
  } catch (error) {
    console.error('❌ Atlas database setup failed:', error.message);
    console.error('Full error:', error);
    await mongoose.disconnect();
    process.exit(1);
  }
};

// Run the setup
setupAtlasDatabase();
