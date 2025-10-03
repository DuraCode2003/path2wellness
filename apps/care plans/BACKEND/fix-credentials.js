// Quick fix for credential issues - creates demo users via API
import fetch from 'node-fetch';

async function fixCredentials() {
  console.log('🔧 Fixing credential issues...');
  
  try {
    // Wait for server to be ready
    console.log('⏳ Waiting for server...');
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Check if server is running
    const healthResponse = await fetch('http://localhost:4000/api/health');
    if (!healthResponse.ok) {
      throw new Error('Server not responding');
    }
    console.log('✅ Server is running');
    
    // Create demo users via API
    console.log('👥 Creating demo users...');
    const response = await fetch('http://localhost:4000/api/demo/seed-users', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
    });
    
    if (response.ok) {
      const result = await response.json();
      console.log('✅ Demo users created successfully!');
      console.log('\n🎯 Login Credentials:');
      console.log('👤 Patient: patient@demo.com / demo123');
      console.log('👨‍⚕️ Doctor: doctor@demo.com / demo123');
      console.log('👨‍💼 Admin: admin@demo.com / demo123');
    } else {
      const error = await response.text();
      console.log('❌ Failed to create demo users:', error);
    }
    
  } catch (error) {
    console.log('❌ Error:', error.message);
    console.log('\n🔧 Troubleshooting:');
    console.log('1. Ensure backend server is running (npm run dev)');
    console.log('2. Check MongoDB Atlas connection');
    console.log('3. Verify IP is whitelisted in Atlas (0.0.0.0/0)');
  }
}

fixCredentials();
