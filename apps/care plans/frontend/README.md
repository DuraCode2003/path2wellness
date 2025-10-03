# Path2Wellness React Frontend

A modern React.js frontend for the Path2Wellness healthcare management system, built with the MERN stack.

## 🚀 Features

### Core Functionality
- **Role-Based Dashboard**: Customized interfaces for Patients, Doctors, and Admins
- **Authentication System**: JWT-based login/register with protected routes
- **Care Plan Management**: Create, view, and manage comprehensive care plans
- **Progress Tracking**: Patient progress logging with file uploads and metrics
- **Symptom Reporting**: Detailed symptom tracking with categorization
- **Personal Notes**: Private and shared notes with care plan association
- **Analytics Dashboard**: Interactive charts and insights using Chart.js
- **Admin Panel**: System administration with user and audit management

### Modern UI/UX
- **Responsive Design**: Mobile-first approach with CSS Grid and Flexbox
- **Interactive Charts**: Real-time data visualization with Chart.js
- **File Upload**: Drag & drop interface for medical reports and images
- **Toast Notifications**: User-friendly feedback with react-toastify
- **Loading States**: Smooth loading indicators and skeleton screens
- **Modal Dialogs**: Accessible modal components for detailed views

## 🛠️ Technology Stack

- **React 18.2.0** - Modern React with Hooks and Context API
- **React Router 6.14.1** - Client-side routing with protected routes
- **Axios 1.4.0** - HTTP client for API communication
- **Chart.js 4.3.0** - Interactive charts and data visualization
- **React-ChartJS-2 5.2.0** - React wrapper for Chart.js
- **React-Toastify 9.1.3** - Toast notifications
- **CSS3** - Modern styling with CSS Variables and Grid

## 📁 Project Structure

```
src/
├── components/
│   ├── Layout/
│   │   ├── Navbar.js          # Top navigation bar
│   │   └── Sidebar.js         # Side navigation menu
│   └── ProtectedRoute.js      # Route protection component
├── contexts/
│   └── AuthContext.js         # Authentication context and state
├── pages/
│   ├── Auth/
│   │   ├── Login.js           # Login page with demo accounts
│   │   └── Register.js        # Registration with role selection
│   ├── Dashboard/
│   │   └── Dashboard.js       # Role-based dashboard
│   ├── CarePlans/
│   │   ├── CarePlans.js       # Care plans listing
│   │   └── CreateCarePlan.js  # Care plan creation form
│   ├── Progress/
│   │   └── Progress.js        # Progress tracking interface
│   ├── Symptoms/
│   │   └── Symptoms.js        # Symptom reporting system
│   ├── Notes/
│   │   └── Notes.js           # Personal notes management
│   ├── Analytics/
│   │   └── Analytics.js       # Analytics dashboard
│   ├── Admin/
│   │   └── AdminPanel.js      # Admin management panel
│   └── Profile/
│       └── Profile.js         # User profile settings
├── styles/
│   └── components.css         # Component-specific styles
├── App.js                     # Main application component
├── App.css                    # Application-wide styles
├── index.js                   # React DOM entry point
└── index.css                  # Global CSS styles
```

## 🚦 Getting Started

### Prerequisites
- Node.js 18+ installed
- Backend server running on http://localhost:4000
- MongoDB database connected

### Installation

1. **Navigate to frontend directory:**
   ```bash
   cd "d:\Uni work\SLIIT\Y2S2\ITP Project Files\Path2Wellness\frontend"
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start development server:**
   ```bash
   npm start
   ```

4. **Open browser:**
   Navigate to http://localhost:3000

### Demo Accounts
The system includes pre-configured demo accounts for testing:

| Role | Email | Password |
|------|-------|----------|
| Patient | patient@demo.com | demo123 |
| Doctor | doctor@demo.com | demo123 |
| Admin | admin@demo.com | demo123 |

## 🎯 User Roles & Features

### Patient Dashboard
- **Personal Care Plans**: View assigned care plans with detailed information
- **Progress Tracking**: Submit daily progress with pain levels, mood, and metrics
- **Symptom Reporting**: Report symptoms with severity and categorization
- **Personal Notes**: Create private and shared notes
- **Analytics**: View personal health trends and progress charts
- **File Uploads**: Attach medical reports and images to progress logs

### Doctor Dashboard
- **Patient Management**: View and manage assigned patients
- **Care Plan Creation**: Design comprehensive care plans with prescriptions
- **Progress Monitoring**: Track patient progress and receive alerts
- **Analytics**: Department-wise statistics and patient insights
- **Critical Alerts**: Immediate notifications for severe symptoms
- **Care Plan Updates**: Modify status and instructions

### Admin Dashboard
- **System Overview**: Complete system statistics and health metrics
- **User Management**: View and manage all system users
- **Care Plan Administration**: System-wide care plan management
- **Audit Logs**: Complete activity tracking and compliance
- **Analytics**: System-wide reporting and insights
- **Data Management**: Bulk operations and system maintenance

## 🔧 API Integration

The frontend communicates with the Express.js backend through RESTful APIs:

### Authentication Endpoints
- `POST /api/auth/login` - User authentication
- `POST /api/auth/register` - User registration
- `GET /api/auth/me` - Get current user profile

### Care Management Endpoints
- `GET /api/patient/:id/careplans` - Get patient care plans
- `POST /api/careplans` - Create new care plan
- `POST /api/careplans/:id/feedback` - Submit progress
- `POST /api/careplans/:id/symptoms` - Report symptoms
- `POST /api/careplans/:id/notes` - Add notes

### Analytics Endpoints
- `GET /api/analytics/patient/:id` - Patient analytics
- `GET /api/analytics/doctor/:id/patients` - Doctor analytics
- `GET /api/analytics/admin/overview` - Admin analytics

### File Upload Endpoints
- `POST /api/upload/single` - Single file upload
- `POST /api/upload/multiple` - Multiple file upload

## 🎨 Styling & Theming

### CSS Architecture
- **CSS Variables**: Consistent color scheme and spacing
- **Component Scoping**: Modular CSS with component-specific styles
- **Responsive Design**: Mobile-first approach with breakpoints
- **Accessibility**: WCAG compliant color contrast and focus states

### Color Palette
```css
:root {
  --primary: #2563eb;        /* Blue */
  --success: #10b981;        /* Green */
  --warning: #f59e0b;        /* Amber */
  --danger: #ef4444;         /* Red */
  --gray-50: #f9fafb;        /* Light gray */
  --gray-900: #111827;       /* Dark gray */
}
```

### Component Styling
- **Cards**: Consistent card design with shadows and borders
- **Forms**: Standardized form controls with validation states
- **Buttons**: Multiple button variants with hover states
- **Tables**: Responsive data tables with sorting and filtering
- **Charts**: Consistent chart styling with brand colors

## 📊 Data Visualization

### Chart Types
- **Line Charts**: Progress trends and time-series data
- **Bar Charts**: Categorical data and comparisons
- **Doughnut Charts**: Distribution and percentage data
- **Area Charts**: Cumulative data visualization

### Chart Features
- **Interactive Tooltips**: Detailed data on hover
- **Responsive Design**: Charts adapt to container size
- **Color Consistency**: Brand-aligned color schemes
- **Animation**: Smooth transitions and loading states

## 🔒 Security Features

### Authentication
- **JWT Tokens**: Secure token-based authentication
- **Protected Routes**: Route-level access control
- **Role-Based Access**: Component-level permission checks
- **Auto Logout**: Automatic session management

### Data Protection
- **Input Validation**: Client-side form validation
- **XSS Prevention**: Sanitized user inputs
- **CSRF Protection**: Cross-site request forgery prevention
- **Secure Headers**: Security-focused HTTP headers

## 🧪 Testing

### Manual Testing Checklist
- [ ] User registration and login flows
- [ ] Role-based dashboard access
- [ ] Care plan creation and management
- [ ] Progress submission with file uploads
- [ ] Symptom reporting and categorization
- [ ] Notes creation and editing
- [ ] Analytics data visualization
- [ ] Admin panel functionality
- [ ] Responsive design on mobile devices
- [ ] Cross-browser compatibility

### Test Scenarios
1. **Patient Journey**: Register → Login → View Care Plans → Submit Progress
2. **Doctor Workflow**: Login → Create Care Plan → Monitor Patients → View Analytics
3. **Admin Tasks**: Login → View System Stats → Manage Users → Review Audit Logs

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Environment Variables
Create `.env` file in frontend root:
```env
REACT_APP_API_URL=http://localhost:4000
REACT_APP_VERSION=1.0.0
```

### Deployment Options
- **Netlify**: Automatic deployment from Git
- **Vercel**: Zero-config deployment
- **AWS S3**: Static website hosting
- **Firebase Hosting**: Google Cloud hosting

## 🔧 Development

### Available Scripts
- `npm start` - Start development server
- `npm run build` - Build for production
- `npm test` - Run test suite
- `npm run eject` - Eject from Create React App

### Code Style
- **ES6+ Features**: Modern JavaScript syntax
- **Functional Components**: React Hooks over class components
- **Context API**: State management without Redux
- **Async/Await**: Promise handling
- **Destructuring**: Clean object/array handling

## 📝 Contributing

1. Follow React best practices
2. Use functional components with hooks
3. Implement proper error handling
4. Add loading states for async operations
5. Ensure responsive design
6. Write meaningful commit messages

## 🆘 Troubleshooting

### Common Issues
1. **CORS Errors**: Ensure backend proxy is configured
2. **Authentication Issues**: Check JWT token storage
3. **Chart Rendering**: Verify Chart.js registration
4. **File Upload**: Check file size and type restrictions
5. **Responsive Issues**: Test on multiple screen sizes

### Debug Tips
- Use React Developer Tools
- Check browser console for errors
- Verify API responses in Network tab
- Test with different user roles
- Clear localStorage for fresh state

---

**Path2Wellness React Frontend** - Modern healthcare management interface 🏥⚛️
