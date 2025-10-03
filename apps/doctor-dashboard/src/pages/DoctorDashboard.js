import { useState, useEffect } from "react";
import { Routes, Route, useNavigate, useLocation } from "react-router-dom";
import { 
  Home, 
  Users, 
  Calendar, 
  FileText, 
  User, 
  LogOut, 
  Menu, 
  Bell,
  AlertTriangle
} from 'lucide-react';
import DoctorHome from "./DoctorHome";
import MyPatients from "./MyPatients";
import Appointments from "./Appointments";
import MedicalRecords from "./MedicalRecords";
import DoctorProfile from "./DoctorProfile";
import EscalationTickets from "./EscalationTickets";
import '../DoctorDashboard.css';

const DoctorDashboard = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const navigate = useNavigate();
  const location = useLocation();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const userData = JSON.parse(localStorage.getItem("user") || "{}");
    setUser(userData);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("role");
    navigate("/login");
  };

  const menuItems = [
    { name: "Dashboard", path: "/doctor-dashboard", icon: Home },
    { name: "My Patients", path: "/profile/doctor-patients", icon: Users },
    { name: "Appointments", path: "/doctor-appointments/dashboard", icon: Calendar },
    { name: "Medical Records", path: "/doctor/records", icon: FileText },
    { name: "Escalation Tickets", path: "/pathai/escalations", icon: AlertTriangle },
    { name: "Profile", path: "/profile-management/user-profile", icon: User },
  ];

  return (
    <div className="doctor-dashboard">
      <div className="flex h-screen">
        {/* Sidebar */}
        <div
          className={`sidebar ${
            sidebarOpen ? "w-64" : "w-20"
          } flex flex-col transition-all duration-300`}
        >
          <div className="sidebar-header">
            {sidebarOpen && (
              <h1 className="sidebar-logo">Doctor Portal</h1>
            )}
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="sidebar-toggle"
            >
              <Menu size={20} />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto">
            <nav className="nav-menu">
              <ul className="space-y-1">
                {menuItems.map((item) => {
                  const IconComponent = item.icon;
                  return (
                    <li key={item.path} className="nav-item">
                      <button
                        onClick={() => navigate(item.path)}
                        className={`nav-button ${
                          location.pathname === item.path ? "active" : ""
                        }`}
                      >
                        <IconComponent className="nav-icon" size={20} />
                        {sidebarOpen && <span className="nav-text">{item.name}</span>}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </div>

          <div className="logout-section">
            <button
              onClick={handleLogout}
              className="logout-button"
            >
              <LogOut className="nav-icon" size={20} />
              {sidebarOpen && <span className="nav-text">Logout</span>}
            </button>
          </div>
        </div>

        {/* Main Content */}
        <div className="main-content">
          {/* Top Navigation */}
          <header className="main-header">
            <div className="header-content">
              <div className="flex items-center">
                <h2 className="page-title">
                  {menuItems.find((item) => item.path === location.pathname)?.name || "Dashboard"}
                </h2>
              </div>
              <div className="user-section">
                <button className="notification-btn">
                  <Bell size={20} />
                </button>
                <div className="flex items-center space-x-3">
                  <div className="user-avatar">
                    {user?.name?.charAt(0) || "D"}
                  </div>
                  {sidebarOpen && (
                    <span className="user-name">{user?.name || "Doctor"}</span>
                  )}
                </div>
              </div>
            </div>
          </header>

          {/* Page Content */}
          <main className="page-content">
            <Routes>
              <Route path="/" element={<DoctorHome />} />
              <Route path="/patients" element={<MyPatients />} />
              <Route path="/appointments" element={<Appointments />} />
              <Route path="/records" element={<MedicalRecords />} />
              <Route path="/escalations" element={<EscalationTickets />} />
              <Route path="/profile" element={<DoctorProfile />} />
            </Routes>
          </main>
        </div>
      </div>
    </div>
  );
};

export default DoctorDashboard;
