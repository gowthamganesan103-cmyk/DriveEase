import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

// Layouts
import MainLayout from '../layouts/MainLayout';
import DashboardLayout from '../layouts/DashboardLayout';

// Route Guards
import ProtectedRoute from '../components/routes/ProtectedRoute';
import RoleProtectedRoute from '../components/routes/RoleProtectedRoute';

// Public Pages
import HomePage from '../pages/public/HomePage';
import BrowseCarsPage from '../pages/public/BrowseCarsPage';
import CarDetailsPage from '../pages/public/CarDetailsPage';

// Auth Pages
import LoginPage from '../pages/auth/LoginPage';
import RegisterPage from '../pages/auth/RegisterPage';

// Customer Pages
import CustomerOverviewPage from '../pages/customer/CustomerOverviewPage';
import MyBookingsPage from '../pages/customer/MyBookingsPage';
import ActiveRentalPage from '../pages/customer/ActiveRentalPage';
import CustomerProfilePage from '../pages/customer/CustomerProfilePage';

// Owner Pages
import OwnerOverviewPage from '../pages/owner/OwnerOverviewPage';
import MyCarsPage from '../pages/owner/MyCarsPage';
import AddCarPage from '../pages/owner/AddCarPage';
import OwnerBookingsPage from '../pages/owner/OwnerBookingsPage';
import OwnerEarningsPage from '../pages/owner/OwnerEarningsPage';
import OwnerProfilePage from '../pages/owner/OwnerProfilePage';

// Admin Pages
import AdminOverviewPage from '../pages/admin/AdminOverviewPage';
import AdminCarsPage from '../pages/admin/AdminCarsPage';
import AdminUsersPage from '../pages/admin/AdminUsersPage';
import AdminBookingsPage from '../pages/admin/AdminBookingsPage';

const AppRoutes = () => {
  return (
    <Routes>
      {/* Public Pages with Main Layout (Navbar + Footer) */}
      <Route element={<MainLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/browse" element={<BrowseCarsPage />} />
        <Route path="/cars/:id" element={<CarDetailsPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
      </Route>

      {/* Customer Dashboard Routes */}
      <Route
        path="/customer"
        element={
          <RoleProtectedRoute allowedRoles={['CUSTOMER', 'ADMIN']}>
            <DashboardLayout title="Customer Portal" />
          </RoleProtectedRoute>
        }
      >
        <Route index element={<Navigate to="/customer/overview" replace />} />
        <Route path="overview" element={<CustomerOverviewPage />} />
        <Route path="bookings" element={<MyBookingsPage />} />
        <Route path="active-rental" element={<ActiveRentalPage />} />
        <Route path="profile" element={<CustomerProfilePage />} />
      </Route>

      {/* Owner Dashboard Routes */}
      <Route
        path="/owner"
        element={
          <RoleProtectedRoute allowedRoles={['OWNER', 'ADMIN']}>
            <DashboardLayout title="Owner Host Portal" />
          </RoleProtectedRoute>
        }
      >
        <Route index element={<Navigate to="/owner/overview" replace />} />
        <Route path="overview" element={<OwnerOverviewPage />} />
        <Route path="cars" element={<MyCarsPage />} />
        <Route path="add-car" element={<AddCarPage />} />
        <Route path="bookings" element={<OwnerBookingsPage />} />
        <Route path="earnings" element={<OwnerEarningsPage />} />
        <Route path="profile" element={<OwnerProfilePage />} />
      </Route>

      {/* Admin Dashboard Routes */}
      <Route
        path="/admin"
        element={
          <RoleProtectedRoute allowedRoles={['ADMIN']}>
            <DashboardLayout title="Platform Administration" />
          </RoleProtectedRoute>
        }
      >
        <Route index element={<Navigate to="/admin/overview" replace />} />
        <Route path="overview" element={<AdminOverviewPage />} />
        <Route path="cars" element={<AdminCarsPage />} />
        <Route path="users" element={<AdminUsersPage />} />
        <Route path="bookings" element={<AdminBookingsPage />} />
      </Route>

      {/* Catch-all redirect to Home */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export default AppRoutes;
