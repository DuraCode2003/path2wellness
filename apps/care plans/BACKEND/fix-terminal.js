// Path2Wellness Terminal Fix Script
import { spawn, exec } from 'child_process';
import { promisify } from 'util';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const execAsync = promisify(exec);
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

console.log('🔧 Path2Wellness Terminal Fix Script');
console.log('====================================\n');

async function checkAndFixIssues() {
  // 1. Check if uploads directory exists
  console.log('📁 Checking uploads directory...');
  const uploadsDir = path.join(__dirname, 'uploads');
  if (!fs.existsSync(uploadsDir)) {
    console.log('⚠️  Creating uploads directory...');
    fs.mkdirSync(uploadsDir, { recursive: true });
    console.log('✅ Uploads directory created');
  } else {
    console.log('✅ Uploads directory exists');
  }

  // 2. Check if public directory exists
  console.log('📁 Checking public directory...');
  const publicDir = path.join(__dirname, 'public');
  if (!fs.existsSync(publicDir)) {
    console.log('⚠️  Creating public directory...');
    fs.mkdirSync(publicDir, { recursive: true });
    console.log('✅ Public directory created');
  } else {
    console.log('✅ Public directory exists');
  }

  // 3. Check MongoDB configuration
  console.log('\n🔌 Checking MongoDB configuration...');
  
  // Read .env file to check MongoDB URI
  const envPath = path.join(__dirname, '.env');
  if (fs.existsSync(envPath)) {
    const envContent = fs.readFileSync(envPath, 'utf8');
    const isAtlas = envContent.includes('mongodb+srv://');
    
    if (isAtlas) {
      console.log('✅ Using MongoDB Atlas (Cloud Database)');
      console.log('📡 No local MongoDB service needed');
    } else {
      console.log('🔌 Using Local MongoDB - checking service...');
      try {
        await execAsync('sc query MongoDB', { timeout: 5000 });
        console.log('✅ MongoDB service found');
        
        try {
          await execAsync('net start MongoDB', { timeout: 10000 });
          console.log('✅ MongoDB service started');
        } catch (error) {
          if (error.message.includes('already been started')) {
            console.log('✅ MongoDB service already running');
          } else {
            console.log('⚠️  Could not start MongoDB service:', error.message);
          }
        }
      } catch (error) {
        console.log('❌ MongoDB service not found. Please install MongoDB Community Server');
        console.log('   Download from: https://www.mongodb.com/try/download/community');
      }
    }
  } else {
    console.log('⚠️  .env file not found - using default local MongoDB');
  }

  // 4. Kill any processes on port 4000
  console.log('\n🔌 Checking port 4000...');
  try {
    const { stdout } = await execAsync('netstat -ano | findstr :4000', { timeout: 5000 });
    if (stdout.trim()) {
      console.log('⚠️  Port 4000 is in use. Attempting to free it...');
      const lines = stdout.trim().split('\n');
      const pids = lines.map(line => {
        const parts = line.trim().split(/\s+/);
        return parts[parts.length - 1];
      }).filter(pid => pid && !isNaN(pid));
      
      for (const pid of [...new Set(pids)]) {
        try {
          await execAsync(`taskkill /PID ${pid} /F`, { timeout: 5000 });
          console.log(`✅ Killed process ${pid}`);
        } catch (e) {
          console.log(`⚠️  Could not kill process ${pid}:`, e.message);
        }
      }
    } else {
      console.log('✅ Port 4000 is available');
    }
  } catch (error) {
    console.log('✅ Port 4000 appears to be available');
  }

  // 5. Check dependencies
  console.log('\n📦 Checking dependencies...');
  if (fs.existsSync(path.join(__dirname, 'node_modules'))) {
    console.log('✅ Dependencies installed');
  } else {
    console.log('⚠️  Installing dependencies...');
    try {
      await execAsync('npm install', { cwd: __dirname, timeout: 60000 });
      console.log('✅ Dependencies installed successfully');
    } catch (error) {
      console.log('❌ Failed to install dependencies:', error.message);
    }
  }

  console.log('\n🎯 Terminal Fix Complete!');
  console.log('\nYou can now try:');
  console.log('1. npm run diagnose  - Run diagnostics');
  console.log('2. npm run dev       - Start development server');
  console.log('3. npm start         - Start production server');
  console.log('4. npm run seed      - Create demo users');
}

checkAndFixIssues().catch(console.error);
