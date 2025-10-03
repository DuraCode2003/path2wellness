// Path2Wellness Backend Diagnostic Tool
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { createServer } from 'http';

dotenv.config();

console.log('🔍 Path2Wellness Backend Diagnostics');
console.log('=====================================\n');

// Check Node.js version
console.log('✅ Node.js Version:', process.version);

// Check environment variables
console.log('\n📋 Environment Configuration:');
console.log('- PORT:', process.env.PORT || '4000 (default)');
console.log('- MONGO_URI:', process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/path2wellness (default)');
console.log('- JWT_SECRET:', process.env.JWT_SECRET ? '✅ Set' : '⚠️  Using default');
console.log('- SMTP_USER:', process.env.SMTP_USER || '❌ Not configured');
console.log('- SMTP_PASS:', process.env.SMTP_PASS ? '✅ Set' : '❌ Not configured');

// Test MongoDB connection
console.log('\n🔌 Testing MongoDB Connection...');
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/path2wellness';

try {
  // Check if using Atlas or local MongoDB
  const isAtlas = MONGO_URI.includes('mongodb+srv://');
  console.log(`📡 Connection type: ${isAtlas ? 'MongoDB Atlas (Cloud)' : 'Local MongoDB'}`);
  
  await mongoose.connect(MONGO_URI, { 
    dbName: 'path2wellness',
    serverSelectionTimeoutMS: 10000 // 10 second timeout for cloud
  });
  console.log('✅ MongoDB connected successfully');
  
  // Test database operations
  const collections = await mongoose.connection.db.listCollections().toArray();
  console.log(`✅ Database accessible - ${collections.length} collections found`);
  
  // Test a simple query
  const stats = await mongoose.connection.db.stats();
  console.log(`✅ Database stats - Size: ${(stats.dataSize / 1024 / 1024).toFixed(2)} MB`);
  
  await mongoose.disconnect();
} catch (error) {
  console.log('❌ MongoDB connection failed:', error.message);
  
  if (MONGO_URI.includes('mongodb+srv://')) {
    console.log('\n🔧 MongoDB Atlas troubleshooting:');
    console.log('1. Check your internet connection');
    console.log('2. Verify username and password in connection string');
    console.log('3. Ensure your IP is whitelisted in MongoDB Atlas');
    console.log('4. Check if the cluster is running');
  } else {
    console.log('\n🔧 Local MongoDB troubleshooting:');
    console.log('1. Start MongoDB service: net start MongoDB');
    console.log('2. Install MongoDB Community Server');
    console.log('3. Check if MongoDB is running on port 27017');
  }
}

// Test port availability
console.log('\n🔌 Testing Port Availability...');
const PORT = process.env.PORT || 4000;

const testServer = createServer();
testServer.listen(PORT, () => {
  console.log(`✅ Port ${PORT} is available`);
  testServer.close();
}).on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.log(`❌ Port ${PORT} is already in use`);
    console.log('🔧 Solution: Kill the process using this port or use a different port');
  } else {
    console.log(`❌ Port test failed:`, err.message);
  }
});

// Check required directories
console.log('\n📁 Checking Required Directories...');
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const requiredDirs = ['uploads', 'public'];
const requiredFiles = [
  'models/index.js',
  'middleware/auth.js',
  'utils/validation.js',
  'utils/notifications.js',
  'utils/fileUpload.js',
  'routes/analytics.js'
];

requiredDirs.forEach(dir => {
  const dirPath = path.join(__dirname, dir);
  if (fs.existsSync(dirPath)) {
    console.log(`✅ Directory exists: ${dir}`);
  } else {
    console.log(`⚠️  Creating directory: ${dir}`);
    fs.mkdirSync(dirPath, { recursive: true });
  }
});

requiredFiles.forEach(file => {
  const filePath = path.join(__dirname, file);
  if (fs.existsSync(filePath)) {
    console.log(`✅ File exists: ${file}`);
  } else {
    console.log(`❌ Missing file: ${file}`);
  }
});

console.log('\n🎯 Diagnostic Complete!');
console.log('\nNext steps:');
console.log('1. Ensure MongoDB is running');
console.log('2. Run: npm run dev (for development)');
console.log('3. Run: npm start (for production)');
console.log('4. Test API: http://localhost:4000/api/health');
