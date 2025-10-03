// MongoDB Atlas Connection Diagnostic Tool
import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

async function testMongoDBConnection() {
  console.log('🔍 MongoDB Atlas Connection Diagnostic');
  console.log('=====================================\n');

  const MONGO_URI = process.env.MONGO_URI;
  console.log('📡 Connection String:', MONGO_URI ? 'Found' : 'Missing');
  
  if (!MONGO_URI) {
    console.log('❌ MONGO_URI not found in .env file');
    return;
  }

  // Parse connection string to check components
  try {
    const url = new URL(MONGO_URI.replace('mongodb+srv://', 'https://'));
    console.log('🔗 Cluster Host:', url.hostname);
    console.log('👤 Username:', url.username);
    console.log('🔑 Password:', url.password ? '***' : 'Missing');
  } catch (e) {
    console.log('❌ Invalid connection string format');
  }

  console.log('\n🔌 Testing Connection...');
  
  try {
    // Test with shorter timeout first
    await mongoose.connect(MONGO_URI, {
      serverSelectionTimeoutMS: 5000,
      connectTimeoutMS: 5000,
      socketTimeoutMS: 5000,
    });
    
    console.log('✅ MongoDB Atlas connected successfully!');
    
    // Test database operations
    const admin = mongoose.connection.db.admin();
    const result = await admin.ping();
    console.log('✅ Database ping successful');
    
    // List databases
    const databases = await admin.listDatabases();
    console.log(`✅ Found ${databases.databases.length} databases`);
    
    await mongoose.disconnect();
    console.log('✅ Connection test completed successfully');
    
  } catch (error) {
    console.log('❌ Connection failed:', error.message);
    
    console.log('\n🔧 Troubleshooting Steps:');
    
    if (error.message.includes('ENOTFOUND')) {
      console.log('1. ❌ DNS Resolution Failed');
      console.log('   - Check your internet connection');
      console.log('   - Try using a different DNS (8.8.8.8)');
    }
    
    if (error.message.includes('authentication failed')) {
      console.log('2. ❌ Authentication Failed');
      console.log('   - Verify username/password in connection string');
      console.log('   - Check if user exists in MongoDB Atlas');
    }
    
    if (error.message.includes('timed out') || error.message.includes('ETIMEDOUT')) {
      console.log('3. ❌ Connection Timeout');
      console.log('   - Your IP might not be whitelisted');
      console.log('   - Go to MongoDB Atlas → Network Access');
      console.log('   - Add IP Address: 0.0.0.0/0 (for development)');
      console.log('   - Check if cluster is paused/stopped');
    }
    
    if (error.message.includes('ECONNREFUSED')) {
      console.log('4. ❌ Connection Refused');
      console.log('   - Firewall or network blocking connection');
      console.log('   - Try from a different network');
    }
    
    console.log('\n📋 Quick Fixes:');
    console.log('1. Go to https://cloud.mongodb.com');
    console.log('2. Navigate to Network Access → Add IP → 0.0.0.0/0');
    console.log('3. Check Database Access → Ensure user exists');
    console.log('4. Verify cluster is running (not paused)');
  }
}

testMongoDBConnection();
