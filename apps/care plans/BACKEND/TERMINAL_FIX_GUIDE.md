# Path2Wellness Backend - Terminal Fix Guide

## 🚀 Quick Fix Commands

Run these commands in your terminal (PowerShell) from the BACKEND directory:

```powershell
# 1. Fix common issues automatically
npm run fix

# 2. Run diagnostics to check everything
npm run diagnose

# 3. Complete setup (fix + diagnose)
npm run setup
```

## 🔧 Manual Troubleshooting Steps

### Step 1: Check MongoDB
Your project uses **MongoDB Atlas (Cloud Database)**, so no local MongoDB installation is needed!

```powershell
# Your connection string is already configured:
# mongodb+srv://Uthsara_59:kaps_59@cluster-kaps59.vrblbjj.mongodb.net/path2wellness

# Just ensure you have internet connection for Atlas
```

**MongoDB Atlas Checklist:**
- ✅ Internet connection active
- ✅ Cluster is running in Atlas dashboard
- ✅ IP address is whitelisted (0.0.0.0/0 for development)
- ✅ Username/password are correct

### Step 2: Check Port 4000
```powershell
# Check what's using port 4000
netstat -ano | findstr :4000

# Kill process using port 4000 (replace PID with actual process ID)
taskkill /PID <PID> /F
```

### Step 3: Install Dependencies
```powershell
# Install all required packages
npm install

# Or clean install
npm ci
```

### Step 4: Start the Server
```powershell
# Development mode (auto-restart on changes)
npm run dev

# Production mode
npm start

# Create demo users
npm run seed
```

## 🔍 Common Issues & Solutions

### Issue 1: "MongoDB connection failed"
**Solution for MongoDB Atlas:**
1. Check your internet connection
2. Verify cluster is running in MongoDB Atlas dashboard
3. Ensure IP is whitelisted (Network Access → Add IP → 0.0.0.0/0)
4. Confirm username/password in connection string
5. Check if cluster is paused (resume if needed)

### Issue 2: "Port 4000 is already in use"
**Solution:**
1. Find the process: `netstat -ano | findstr :4000`
2. Kill the process: `taskkill /PID <PID> /F`
3. Or change port in `.env` file

### Issue 3: "Cannot find module"
**Solution:**
1. Delete `node_modules` folder
2. Run `npm install`
3. Check if all files exist

### Issue 4: "Permission denied"
**Solution:**
1. Run terminal as Administrator
2. Check file permissions
3. Ensure antivirus isn't blocking files

## 📋 Environment Setup

Make sure your `.env` file has these variables:
```env
PORT=4000
MONGO_URI=mongodb+srv://Uthsara_59:kaps_59@cluster-kaps59.vrblbjj.mongodb.net/path2wellness
JWT_SECRET=path2wellness_jwt_secret_change_in_production
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your_email@gmail.com
SMTP_PASS=your_app_password
```

## 🧪 Testing the Setup

After fixing issues, test these endpoints:

```powershell
# Health check
curl http://localhost:4000/api/health

# Create demo users
curl -X POST http://localhost:4000/api/demo/seed-users

# Test login
curl -X POST http://localhost:4000/api/auth/login -H "Content-Type: application/json" -d "{\"email\":\"patient@demo.com\",\"password\":\"demo123\"}"
```

## 📞 Need Help?

If issues persist:
1. Run `npm run diagnose` and share the output
2. Check the terminal error messages
3. Ensure all required software is installed:
   - Node.js (v18+)
   - MongoDB Community Server
   - Git (optional)

## 🎯 Success Indicators

You'll know everything is working when:
- ✅ MongoDB connects successfully
- ✅ Server starts on port 4000
- ✅ Health endpoint returns "OK"
- ✅ Demo users can be created
- ✅ No error messages in terminal
