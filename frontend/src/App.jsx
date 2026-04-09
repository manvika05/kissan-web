import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { MockDataProvider, useMockData } from './context/MockDataContext';

// Layouts
import MainLayout from './layouts/MainLayout';
import DashboardLayout from './layouts/DashboardLayout';

// Public Pages
import Home from './pages/Home';
import Marketplace from './pages/Marketplace';
import Delivery from './pages/Delivery';
import ProductDetails from './pages/ProductDetails';
import Checkout from './pages/Checkout';
import Login from './pages/Login';
import Register from './pages/Register';

// Farmer Dashboard Pages
import FarmerDashboard from './pages/FarmerDashboard';
import AddCrop from './pages/AddCrop';
import FarmerListings from './pages/FarmerListings';

// Admin Pages
import AdminDashboard from './pages/AdminDashboard';

// Protected Route Wrapper
const ProtectedRoute = ({ children, allowedRoles }) => {
  const { userRole } = useMockData();
  if (!allowedRoles.includes(userRole)) {
    return <Navigate to="/login" replace />;
  }
  return children;
};

function AppRoutes() {
  return (
    <Routes>
      {/* Public Pages with MainLayout */}
      <Route path="/" element={<MainLayout><Home /></MainLayout>} />
      <Route path="/marketplace" element={<MainLayout><Marketplace /></MainLayout>} />
      <Route path="/product/:id" element={<MainLayout><ProductDetails /></MainLayout>} />
      <Route path="/checkout/:id" element={<MainLayout><Checkout /></MainLayout>} />
      <Route path="/delivery" element={<MainLayout><Delivery /></MainLayout>} />
      <Route path="/login" element={<MainLayout><Login /></MainLayout>} />
      <Route path="/signup" element={<MainLayout><Register /></MainLayout>} />

      {/* Farmer Dashboard Routes */}
      <Route path="/farmer/*" element={
        <ProtectedRoute allowedRoles={['farmer']}>
          <DashboardLayout role="farmer">
            <Routes>
              <Route path="dashboard" element={<FarmerDashboard />} />
              <Route path="add-crop" element={<AddCrop />} />
              <Route path="listings" element={<FarmerListings />} />
              <Route path="orders" element={<FarmerDashboard />} />
            </Routes>
          </DashboardLayout>
        </ProtectedRoute>
      } />

      {/* Admin Dashboard Routes */}
      <Route path="/admin/*" element={
        <ProtectedRoute allowedRoles={['admin']}>
          <DashboardLayout role="admin">
            <Routes>
              <Route path="" element={<AdminDashboard />} />
              <Route path="users" element={<AdminDashboard />} />
              <Route path="orders" element={<AdminDashboard />} />
              <Route path="settings" element={<AdminDashboard />} />
            </Routes>
          </DashboardLayout>
        </ProtectedRoute>
      } />
    </Routes>
  );
}

function App() {
  return (
    <MockDataProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </MockDataProvider>
  );
}

export default App;
