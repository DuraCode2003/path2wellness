import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import DoctorDashboard from './pages/DoctorDashboard';
import DoctorHome from './pages/DoctorHome';
import MyPatients from './pages/MyPatients';
import Appointments from './pages/Appointments';
import MedicalRecords from './pages/MedicalRecords';
import DoctorProfile from './pages/DoctorProfile';
import EscalationTickets from './pages/EscalationTickets';
import './index.css';

const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/doctor" element={<DoctorDashboard />}>
          <Route index element={<Navigate to="home" replace />} />
          <Route path="home" element={<DoctorHome />} />
          <Route path="patients" element={<MyPatients />} />
          <Route path="appointments" element={<Appointments />} />
          <Route path="records" element={<MedicalRecords />} />
          <Route path="escalations" element={<EscalationTickets />} />
          <Route path="profile" element={<DoctorProfile />} />
        </Route>
        <Route path="*" element={<Navigate to="/doctor/home" replace />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);
