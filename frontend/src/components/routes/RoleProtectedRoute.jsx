import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import LoadingSpinner from '../common/LoadingSpinner';

const RoleProtectedRoute = ({ children, allowedRoles = [] }) => {
  const { isAuthenticated, user, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <LoadingSpinner size="lg" text="Verifying permissions..." />
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  const userRole = (user?.role || '').toUpperCase();
  const normalizedAllowedRoles = allowedRoles.map((r) => r.toUpperCase());

  if (allowedRoles.length > 0 && !normalizedAllowedRoles.includes(userRole)) {
    // Redirect to respective dashboard if role doesn't match
    if (userRole === 'OWNER') {
      return <Navigate to="/owner/overview" replace />;
    } else if (userRole === 'ADMIN') {
      return <Navigate to="/admin/overview" replace />;
    } else {
      return <Navigate to="/customer/overview" replace />;
    }
  }

  return children;
};

export default RoleProtectedRoute;
