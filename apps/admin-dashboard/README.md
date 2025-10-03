# Path2Wellness Admin Dashboard

A comprehensive admin dashboard for the Path2Wellness healthcare system, specializing in pregnancy and ENT care management.

## Features

### 🏥 Healthcare Management
- **Patient Management**: Track pregnancy and ENT patients
- **Doctor Management**: Manage healthcare providers and their schedules
- **Appointment System**: Schedule and manage patient appointments
- **AI Analytics**: Monitor 24/7 chatbot performance and patient interactions

### 📊 Analytics & Reporting
- **Real-time Dashboard**: Key metrics and performance indicators
- **Patient Growth Tracking**: Monitor patient acquisition trends
- **AI Performance Metrics**: Chatbot query resolution and satisfaction rates
- **Doctor Performance Reports**: Track appointments, ratings, and patient load

### 🔐 Security & Settings
- **Secure Authentication**: Admin login with demo credentials
- **System Settings**: Configure notifications, AI chatbot, and maintenance mode
- **User Management**: Add, edit, and manage system users

## Technology Stack

- **Frontend**: React 18 with functional components and hooks
- **Routing**: React Router DOM v6
- **Styling**: Tailwind CSS with custom Path2Wellness branding
- **Icons**: Emoji-based icons for better accessibility
- **State Management**: React useState and useEffect hooks

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd admin-dashboard
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open your browser and navigate to `http://localhost:3000`

### Demo Login Credentials
- **Email**: admin@path2wellness.com
- **Password**: admin123

## Project Structure

```
src/
├── components/
│   ├── Login.js          # Authentication component
│   ├── Appointments.js   # Appointment management
│   └── Reports.js        # Analytics and reporting
├── pages/
│   └── AdminDashboard.js # Main dashboard layout
├── App.js               # Main app component with routing
├── index.js             # App entry point
└── index.css            # Global styles and animations
```

## Key Components

### Dashboard Home
- Real-time statistics for patients, doctors, appointments, and AI interactions
- Recent activity feed with healthcare-specific actions
- Quick action buttons for common tasks

### Patient & Doctor Management
- Searchable user tables with filtering capabilities
- Add new users with role-based permissions
- User status tracking and management

### Appointments
- Comprehensive appointment scheduling system
- Filter by status (Confirmed, Pending, Completed, Cancelled)
- Filter by type (Pregnancy, ENT)
- Appointment summary statistics

### Reports & Analytics
- Overview dashboard with key performance metrics
- AI chatbot performance analysis
- Doctor performance tracking
- Patient growth trends visualization

### Settings
- System configuration options
- Notification preferences
- AI chatbot toggle
- Maintenance mode control

## Branding

The dashboard follows Path2Wellness branding guidelines:
- **Primary Colors**: Gradient from #667eea to #764ba2
- **Design**: Modern, clean interface with rounded corners and subtle shadows
- **Typography**: Clean, readable fonts with proper hierarchy
- **Icons**: Healthcare-focused emoji icons for better user experience

## Features in Detail

### Authentication
- Secure login system with token-based authentication
- Session management with localStorage
- Protected routes for admin access

### Responsive Design
- Mobile-first approach with responsive grid layouts
- Collapsible sidebar for mobile devices
- Touch-friendly interface elements

### Data Management
- Mock data for demonstration purposes
- Real-time updates and state management
- Search and filtering capabilities across all data tables

## Development

### Available Scripts
- `npm start`: Start development server
- `npm build`: Build for production
- `npm test`: Run test suite
- `npm eject`: Eject from Create React App

### Customization
The dashboard is built with modularity in mind. You can easily:
- Add new dashboard components
- Modify the color scheme in `index.css`
- Extend the routing in `App.js`
- Add new menu items in `AdminDashboard.js`

## Deployment

To deploy the admin dashboard:

1. Build the production version:
```bash
npm run build
```

2. Deploy the `build` folder to your web server or hosting platform

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For support and questions, please contact the Path2Wellness development team.

---

**Path2Wellness** - Smart Healthcare for Pregnancy & ENT Care
