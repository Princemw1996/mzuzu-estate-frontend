import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { isAuthenticated, getUserRole } from './services/auth';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';

// Import Components
import AdminLogin from './components/Auth/Login';
import AdminLayout from './components/Admin/AdminLayout';
import UserLayout from './components/User/UserLayout';
import AdminDashboard from './components/Admin/Dashboard';
import PropertiesList from './components/Admin/PropertiesList';
import AddProperty from './components/Admin/AddProperty';  // Add this import
import InquiriesList from './components/Admin/InquiriesList';
import Properties from './components/User/Properties';
import PropertyDetail from './components/User/PropertyDetail';

// Protected Route Component
const ProtectedRoute = ({ children, requireAdmin = true }) => {
  if (!isAuthenticated()) {
    return <Navigate to="/admin/login" />;
  }

  if (requireAdmin && getUserRole() !== 'admin') {
    return <Navigate to="/" />;
  }

  return children;
};

function App() {
  return (
    <Router>
      <Routes>
        {/* User Routes */}
        <Route path="/" element={<UserLayout />}>
          <Route index element={<Navigate to="/properties" />} />
          <Route path="properties" element={<Properties />} />
          <Route path="properties/:id" element={<PropertyDetail />} />
        </Route>

        {/* Admin Routes */}
        <Route path="/admin/login" element={<AdminLogin />} />
        
        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Navigate to="dashboard" />} />
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="properties" element={<PropertiesList />} />
          <Route path="add-property" element={<AddProperty />} />  {/* Add this route */}
          <Route path="inquiries" element={<InquiriesList />} />
        </Route>

        {/* Catch all route */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}

export default App;