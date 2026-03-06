import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import RoleSelection from './pages/RoleSelection';
import SignUpUser from './pages/SignUpUser';
import SignUpVolunteer from './pages/SignUpVolunteer';
import Login from './pages/Login';
import UserDashboard from './pages/UserDashboard';
import VolunteerDashboard from './pages/VolunteerDashboard';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/role-selection" element={<RoleSelection />} />
        <Route path="/signup-user" element={<SignUpUser />} />
        <Route path="/signup-volunteer" element={<SignUpVolunteer />} />
        <Route path="/login" element={<Login />} />
        <Route path="/user-dashboard" element={<UserDashboard />} />
        <Route path="/volunteer-dashboard" element={<VolunteerDashboard />} />
      </Routes>
    </Router>
  );
}

export default App;
