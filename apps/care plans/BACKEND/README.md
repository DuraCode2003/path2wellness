# Path2Wellness - Pre & Post Care Management System

A comprehensive healthcare management system built with Node.js, Express, MongoDB, and modern web technologies. This system provides role-based care plan management for patients, doctors, and administrators.

## 🚀 Features

### Core Functionality
- **Role-Based Access Control**: Patient, Doctor, and Admin roles with specific permissions
- **Care Plan Management**: Create, update, and track comprehensive care plans
- **Progress Tracking**: Patients can log daily progress with file uploads
- **Symptom Reporting**: Advanced symptom tracking with categories and severity levels
- **Personal Notes**: Private and shared notes with file attachments
- **Analytics Dashboard**: Real-time charts and insights for all user types

### Advanced Features
- **JWT Authentication**: Secure login with token-based authentication
- **File Upload System**: Support for medical reports, images, and documents
- **Email Notifications**: Automated alerts for care plan updates and critical symptoms
- **Audit Logging**: Complete activity tracking for compliance
- **Data Validation**: Comprehensive input validation and error handling
- **Responsive UI**: Modern, mobile-friendly interface

## 🏗️ Architecture

### Backend Stack
- **Node.js** with ES Modules
- **Express.js** for REST API
- **MongoDB** with Mongoose ODM
- **JWT** for authentication
- **Multer** for file uploads
- **Nodemailer** for email notifications
- **bcryptjs** for password hashing

### Frontend Stack
- **Vanilla JavaScript** with modern ES6+ features
- **Chart.js** for data visualization
- **Responsive CSS** with CSS Grid and Flexbox
- **File Drag & Drop** interface

## 📁 Project Structure

```
BACKEND/
├── middleware/
│   └── auth.js              # JWT authentication middleware
├── models/
│   ├── User.js              # User model with authentication
│   ├── CarePlan.js          # Care plan model
│   ├── ProgressLog.js       # Patient progress tracking
│   ├── Symptom.js           # Symptom reporting
│   ├── Note.js              # Personal notes
│   ├── AuditLog.js          # Activity audit trail
│   └── index.js             # Model exports
├── routes/
│   └── analytics.js         # Analytics endpoints
├── utils/
│   ├── fileUpload.js        # File upload utilities
│   ├── notifications.js     # Email notification system
│   └── validation.js        # Input validation rules
├── public/
│   ├── index.html           # Simple demo interface
│   ├── dashboard.html       # Enhanced dashboard
│   └── auth-dashboard.js    # Dashboard JavaScript
├── uploads/                 # File storage directory
├── server.js                # Main server file
├── package.json             # Dependencies and scripts
├── .env                     # Environment variables
└── README.md                # This file
```

## 🚦 Getting Started

### Prerequisites
- Node.js 18+ installed
- MongoDB running locally or MongoDB Atlas connection
- Git for version control

### Installation

1. **Clone and navigate to the project:**
   ```bash
   cd "d:\Uni work\SLIIT\Y2S2\ITP Project Files\Path2Wellness\BACKEND"
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure environment variables:**
   Update `.env` file with your settings:
   ```env
   PORT=4000
   MONGO_URI=mongodb://127.0.0.1:27017/path2wellness
   JWT_SECRET=your_jwt_secret_here
   SMTP_HOST=smtp.gmail.com
   SMTP_PORT=587
   SMTP_USER=your_email@gmail.com
   SMTP_PASS=your_app_password
   ```

4. **Start the development server:**
   ```bash
   npm run dev
   ```

5. **Access the application:**
   - Simple Demo: http://localhost:4000
   - Enhanced Dashboard: http://localhost:4000/dashboard.html

## 👥 User Roles & Permissions

### Patient Role
- ✅ View personal care plans
- ✅ Submit progress updates with file uploads
- ✅ Report symptoms with detailed tracking
- ✅ Create and manage personal notes
- ✅ View personal analytics dashboard
- ❌ Cannot delete official care plans

### Doctor Role
- ✅ Create and manage care plans
- ✅ View patient progress and history
- ✅ Update care plan status and instructions
- ✅ Receive critical symptom alerts
- ✅ Access patient analytics
- ✅ Archive outdated care plans

### Admin Role
- ✅ All doctor permissions
- ✅ System-wide analytics and reporting
- ✅ User management and audit logs
- ✅ Assign doctors to care plans
- ✅ Override care plan settings
- ✅ Remove invalid/duplicate plans

## 🔐 Authentication

### Demo Accounts
The system includes pre-configured demo accounts:

| Role | Email | Password |
|------|-------|----------|
| Patient | patient@demo.com | demo123 |
| Doctor | doctor@demo.com | demo123 |
| Admin | admin@demo.com | demo123 |

### Creating New Users
Use the registration endpoint or the "Create Demo Users" button in the login interface.

## 📊 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user profile

### Care Plans
- `POST /api/careplans` - Create care plan (Doctor/Admin)
- `GET /api/patient/:id/careplans` - Get patient's care plans
- `PATCH /api/careplans/:id` - Update care plan (Doctor/Admin)
- `PATCH /api/careplans/:id/status` - Update plan status
- `PATCH /api/careplans/:id/archive` - Archive care plan

### Patient Actions
- `POST /api/careplans/:id/feedback` - Submit progress with files
- `POST /api/careplans/:id/symptoms` - Report symptoms
- `POST /api/careplans/:id/notes` - Add personal notes
- `PATCH /api/symptoms/:id` - Update symptom details
- `PATCH /api/notes/:id` - Update notes
- `DELETE /api/notes/:id` - Delete personal notes

### File Uploads
- `POST /api/upload/single` - Upload single file
- `POST /api/upload/multiple` - Upload multiple files

### Analytics
- `GET /api/analytics/patient/:id` - Patient dashboard data
- `GET /api/analytics/doctor/:id/patients` - Doctor overview
- `GET /api/analytics/admin/overview` - System statistics

### Admin Functions
- `POST /api/admin/assign` - Assign doctor to care plan
- `GET /api/admin/careplans` - List all care plans
- `GET /api/admin/audit` - View audit logs
- `DELETE /api/admin/careplans/:id` - Remove care plan

## 📧 Email Notifications

The system sends automated emails for:
- New care plan creation
- Care plan updates
- Critical symptom reports (severe/critical severity)

Configure SMTP settings in `.env` to enable email notifications.

## 📈 Analytics & Reporting

### Patient Analytics
- Pain level trends over time
- Mood tracking with visual charts
- Symptom categorization
- Care plan progress status
- Upcoming follow-up appointments

### Doctor Analytics
- Patient overview with critical alerts
- Department-wise statistics
- High-priority symptom reports
- Care plan distribution by status
- Recent patient activity

### Admin Analytics
- System-wide user statistics
- Monthly activity trends
- Department performance metrics
- Critical symptom monitoring
- User engagement metrics

## 🔒 Security Features

- **Password Hashing**: bcrypt with salt rounds
- **JWT Authentication**: Secure token-based auth
- **Role-Based Access**: Endpoint-level permissions
- **Input Validation**: Comprehensive data validation
- **File Security**: Type and size restrictions
- **Audit Trail**: Complete activity logging
- **CORS Protection**: Cross-origin request handling

## 🗄️ Database Schema

### Collections
- **users**: User accounts with roles and authentication
- **careplans**: Care plan documents with patient/doctor relationships
- **progresslogs**: Patient progress entries with file attachments
- **symptoms**: Symptom reports with categorization
- **notes**: Personal and shared notes
- **auditlogs**: System activity tracking

### Key Relationships
- Users → Care Plans (Many-to-Many via doctor/patient fields)
- Care Plans → Progress Logs (One-to-Many)
- Care Plans → Symptoms (One-to-Many)
- Care Plans → Notes (One-to-Many)

## 🚀 Deployment

### Production Checklist
- [ ] Update JWT_SECRET to a secure random string
- [ ] Configure production MongoDB URI
- [ ] Set up SMTP for email notifications
- [ ] Configure HTTPS/SSL certificates
- [ ] Set up file storage (AWS S3, etc.)
- [ ] Enable MongoDB authentication
- [ ] Set up monitoring and logging
- [ ] Configure backup strategies

### Environment Variables
```env
NODE_ENV=production
PORT=4000
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/path2wellness
JWT_SECRET=your_super_secure_jwt_secret_here
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=notifications@yourdomain.com
SMTP_PASS=your_app_specific_password
```

## 🧪 Testing

### Manual Testing
1. Register new users with different roles
2. Create care plans as a doctor
3. Submit progress as a patient
4. Test file uploads with various formats
5. Verify email notifications (if configured)
6. Check analytics dashboards for each role

### API Testing
Use tools like Postman or curl to test endpoints:
```bash
# Login
curl -X POST http://localhost:4000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"patient@demo.com","password":"demo123"}'

# Create care plan (with JWT token)
curl -X POST http://localhost:4000/api/careplans \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{"patientId":"PATIENT_ID","title":"Recovery Plan","department":"General"}'
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📝 License

This project is licensed under the ISC License - see the package.json file for details.

## 👨‍💻 Author

**Uthsara Keppetipola (Kaps_59)**
- Healthcare Management System Developer
- SLIIT Y2S2 ITP Project

## 🆘 Support

For support and questions:
1. Check the API documentation above
2. Review the console logs for errors
3. Ensure MongoDB is running
4. Verify environment variables are set correctly
5. Check file permissions for uploads directory

---

**Path2Wellness** - Empowering healthcare through technology 🏥✨
