# Path2Wellness - Healthcare Management System

A comprehensive MERN stack application for healthcare management with specialized modules for ENT, Gynecology, and AI-powered health insights.

## Features

- **Patient Landing Page**: Clean, modern interface after login
- **ENT Module**: Ear, Nose & Throat specialty services
- **Gynecology Module**: Women's health services
- **Path AI**: AI-powered health insights and recommendations
- **Responsive Design**: Works on desktop and mobile devices
- **Modern UI**: Beautiful gradients and smooth animations

## Tech Stack

- **Frontend**: React.js (JavaScript), CSS3
- **Backend**: Node.js, Express.js
- **Database**: MongoDB
- **Authentication**: JWT (JSON Web Tokens)

## Project Structure

```
Path2Wellness/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/
│   │   │   ├── LandingPage.js
│   │   │   └── LandingPage.css
│   │   ├── App.js
│   │   └── App.css
├── server.js              # Express backend
├── package.json           # Backend dependencies
└── .env                   # Environment variables
```

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or MongoDB Atlas)
- npm or yarn

### Installation

1. **Clone and navigate to the project:**
   ```bash
   cd /Users/duranka/Path2Wellnes/home
   ```

2. **Install backend dependencies:**
   ```bash
   npm install
   ```

3. **Install frontend dependencies:**
   ```bash
   cd client
   npm install
   cd ..
   ```

4. **Set up environment variables:**
   - Update the `.env` file with your MongoDB connection string
   - Add your JWT secret key

5. **Start MongoDB:**
   - If using local MongoDB: `mongod`
   - If using MongoDB Atlas: Ensure your connection string is correct in `.env`

### Running the Application

#### Development Mode (Recommended)

1. **Start the backend server:**
   ```bash
   npm run dev
   ```

2. **In a new terminal, start the React frontend:**
   ```bash
   npm run client
   ```

The application will be available at:
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

#### Production Mode

1. **Build the React app:**
   ```bash
   npm run build
   ```

2. **Start the production server:**
   ```bash
   npm start
   ```

## API Endpoints

- `GET /api/health` - Health check
- `GET /api/ent` - ENT module endpoint
- `GET /api/gyno` - Gynecology module endpoint
- `GET /api/path-ai` - Path AI module endpoint

## Landing Page Features

### Quick Access
- **Path AI Button**: Direct access to AI-powered health insights

### Medical Specialties
- **ENT Tab**: Access to Ear, Nose & Throat services
  - Hearing Tests
  - Throat Examination
  - Nasal Endoscopy

- **Gynecology Tab**: Access to Women's health services
  - Routine Check-ups
  - Prenatal Care
  - Family Planning

### Dashboard Cards
- Recent Appointments
- Health Records
- Prescriptions

## Customization

### Adding New Specialties
1. Add new tab in `LandingPage.js`
2. Create corresponding API endpoint in `server.js`
3. Add styling in `LandingPage.css`

### Styling
- All styles are in vanilla CSS (no Tailwind)
- Modern gradient backgrounds
- Responsive design with CSS Grid and Flexbox
- Smooth hover animations and transitions

## Security Notes

- JWT tokens for authentication
- Environment variables for sensitive data
- CORS enabled for cross-origin requests
- Input validation and sanitization recommended

## Future Enhancements

- User authentication system
- Appointment booking functionality
- Real-time chat with healthcare providers
- Integration with external health APIs
- Mobile app development

## Support

For issues and questions, please contact the Path2Wellness development team.
