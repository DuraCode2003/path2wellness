# Path2Wellness Deployment Guide

## 🚀 Production Deployment

### Prerequisites
- Node.js 18+ installed on server
- MongoDB Atlas account or MongoDB server
- Domain name (optional)
- SSL certificate (recommended)
- SMTP email service (Gmail, SendGrid, etc.)

### Step 1: Server Setup

#### Option A: Cloud Deployment (Recommended)
**Heroku:**
```bash
# Install Heroku CLI
npm install -g heroku

# Login to Heroku
heroku login

# Create new app
heroku create path2wellness-app

# Set environment variables
heroku config:set NODE_ENV=production
heroku config:set MONGO_URI=mongodb+srv://user:pass@cluster.mongodb.net/path2wellness
heroku config:set JWT_SECRET=your_super_secure_jwt_secret_here
heroku config:set SMTP_USER=your_email@gmail.com
heroku config:set SMTP_PASS=your_app_password

# Deploy
git add .
git commit -m "Deploy to production"
git push heroku main
```

**Railway:**
```bash
# Install Railway CLI
npm install -g @railway/cli

# Login and deploy
railway login
railway init
railway up
```

**DigitalOcean App Platform:**
1. Connect your GitHub repository
2. Set environment variables in the dashboard
3. Deploy automatically

#### Option B: VPS Deployment
**Ubuntu Server Setup:**
```bash
# Update system
sudo apt update && sudo apt upgrade -y

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Install PM2 for process management
sudo npm install -g pm2

# Clone your repository
git clone <your-repo-url>
cd path2wellness

# Install dependencies
npm install --production

# Start with PM2
pm2 start server.js --name "path2wellness"
pm2 startup
pm2 save
```

### Step 2: Database Setup

#### MongoDB Atlas (Recommended)
1. Create account at https://cloud.mongodb.com
2. Create new cluster
3. Create database user
4. Whitelist IP addresses (0.0.0.0/0 for all IPs)
5. Get connection string
6. Update MONGO_URI in environment variables

#### Local MongoDB
```bash
# Install MongoDB
sudo apt install mongodb

# Start MongoDB service
sudo systemctl start mongodb
sudo systemctl enable mongodb

# Create database and user
mongo
> use path2wellness
> db.createUser({
    user: "path2wellness",
    pwd: "secure_password",
    roles: ["readWrite"]
  })
```

### Step 3: Environment Configuration

Create production `.env` file:
```env
NODE_ENV=production
PORT=4000
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/path2wellness?retryWrites=true&w=majority
JWT_SECRET=your_super_secure_random_jwt_secret_minimum_32_characters
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=notifications@yourdomain.com
SMTP_PASS=your_app_specific_password
```

### Step 4: SSL/HTTPS Setup

#### Option A: Using Nginx Reverse Proxy
```nginx
server {
    listen 80;
    server_name yourdomain.com www.yourdomain.com;
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl http2;
    server_name yourdomain.com www.yourdomain.com;

    ssl_certificate /path/to/certificate.crt;
    ssl_certificate_key /path/to/private.key;

    location / {
        proxy_pass http://localhost:4000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }
}
```

#### Option B: Let's Encrypt (Free SSL)
```bash
# Install Certbot
sudo apt install certbot python3-certbot-nginx

# Get certificate
sudo certbot --nginx -d yourdomain.com -d www.yourdomain.com

# Auto-renewal
sudo crontab -e
# Add: 0 12 * * * /usr/bin/certbot renew --quiet
```

### Step 5: File Storage Setup

#### Option A: Local Storage (Simple)
```bash
# Create uploads directory
mkdir -p /var/www/path2wellness/uploads
chmod 755 /var/www/path2wellness/uploads
```

#### Option B: AWS S3 (Recommended for production)
```javascript
// Add to server.js
import AWS from 'aws-sdk';
import multerS3 from 'multer-s3';

const s3 = new AWS.S3({
  accessKeyId: process.env.AWS_ACCESS_KEY_ID,
  secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
  region: process.env.AWS_REGION
});

const upload = multer({
  storage: multerS3({
    s3: s3,
    bucket: process.env.S3_BUCKET_NAME,
    key: function (req, file, cb) {
      cb(null, Date.now().toString() + '-' + file.originalname);
    }
  })
});
```

### Step 6: Security Hardening

#### Firewall Setup
```bash
# UFW (Ubuntu)
sudo ufw allow ssh
sudo ufw allow 80
sudo ufw allow 443
sudo ufw enable
```

#### Additional Security Headers
```javascript
// Add to server.js
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';

app.use(helmet());

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limit each IP to 100 requests per windowMs
});
app.use('/api/', limiter);
```

### Step 7: Monitoring & Logging

#### PM2 Monitoring
```bash
# Monitor processes
pm2 monit

# View logs
pm2 logs path2wellness

# Restart app
pm2 restart path2wellness
```

#### Log Rotation
```bash
# Install PM2 log rotate
pm2 install pm2-logrotate

# Configure
pm2 set pm2-logrotate:max_size 10M
pm2 set pm2-logrotate:retain 30
```

### Step 8: Backup Strategy

#### Database Backup
```bash
# MongoDB backup script
#!/bin/bash
DATE=$(date +%Y%m%d_%H%M%S)
mongodump --uri="$MONGO_URI" --out="/backups/mongodb_$DATE"
tar -czf "/backups/mongodb_$DATE.tar.gz" "/backups/mongodb_$DATE"
rm -rf "/backups/mongodb_$DATE"

# Keep only last 7 days
find /backups -name "mongodb_*.tar.gz" -mtime +7 -delete
```

#### File Backup
```bash
# Backup uploads directory
rsync -av /var/www/path2wellness/uploads/ /backups/uploads/
```

### Step 9: Performance Optimization

#### Enable Gzip Compression
```javascript
import compression from 'compression';
app.use(compression());
```

#### Database Indexing
```javascript
// Add indexes for better performance
await User.createIndexes();
await CarePlan.createIndexes();
await ProgressLog.createIndexes();
```

#### Caching (Redis)
```javascript
import redis from 'redis';
const client = redis.createClient(process.env.REDIS_URL);

// Cache frequently accessed data
app.get('/api/analytics/*', async (req, res) => {
  const cacheKey = req.originalUrl;
  const cached = await client.get(cacheKey);
  
  if (cached) {
    return res.json(JSON.parse(cached));
  }
  
  // Generate data and cache for 5 minutes
  const data = await generateAnalytics();
  await client.setex(cacheKey, 300, JSON.stringify(data));
  res.json(data);
});
```

## 🔍 Health Checks

### Application Health
```bash
# Check if app is running
curl http://localhost:4000/api/health

# Check database connection
curl http://localhost:4000/api/health/db
```

### Automated Monitoring
```javascript
// Add to server.js
app.get('/api/health/db', async (req, res) => {
  try {
    await mongoose.connection.db.admin().ping();
    res.json({ status: 'ok', database: 'connected' });
  } catch (error) {
    res.status(500).json({ status: 'error', database: 'disconnected' });
  }
});
```

## 🚨 Troubleshooting

### Common Issues

**1. MongoDB Connection Failed**
```bash
# Check connection string
echo $MONGO_URI

# Test connection
mongo "$MONGO_URI"
```

**2. File Upload Issues**
```bash
# Check permissions
ls -la uploads/
chmod 755 uploads/
```

**3. Email Not Sending**
```bash
# Test SMTP settings
node -e "
const nodemailer = require('nodemailer');
const transporter = nodemailer.createTransporter({
  host: process.env.SMTP_HOST,
  port: process.env.SMTP_PORT,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS
  }
});
transporter.verify().then(console.log).catch(console.error);
"
```

**4. High Memory Usage**
```bash
# Monitor memory
pm2 monit

# Restart if needed
pm2 restart path2wellness
```

## 📊 Production Checklist

- [ ] Environment variables configured
- [ ] Database connection tested
- [ ] SSL certificate installed
- [ ] File uploads working
- [ ] Email notifications configured
- [ ] Backup strategy implemented
- [ ] Monitoring setup
- [ ] Security headers enabled
- [ ] Rate limiting configured
- [ ] Error logging implemented
- [ ] Health checks working
- [ ] Performance optimized
- [ ] Documentation updated

## 🌐 Domain & DNS

### DNS Configuration
```
Type    Name    Value               TTL
A       @       your.server.ip      300
A       www     your.server.ip      300
CNAME   api     yourdomain.com      300
```

### CDN Setup (Optional)
Consider using Cloudflare for:
- DDoS protection
- Global CDN
- SSL termination
- Caching static assets

---

**Your Path2Wellness application is now ready for production! 🚀**
