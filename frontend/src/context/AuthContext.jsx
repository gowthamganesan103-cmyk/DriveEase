import React, { createContext, useContext, useState, useEffect } from 'react';
import { authService } from '../services/api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  // Parse JWT token payload safely
  const parseJwt = (tokenStr) => {
    try {
      const base64Url = tokenStr.split('.')[1];
      const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
      const jsonPayload = decodeURIComponent(
        atob(base64)
          .split('')
          .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
          .join('')
      );
      return JSON.parse(jsonPayload);
    } catch {
      return null;
    }
  };

  useEffect(() => {
    // Check initial token and user in storage
    const storedToken = localStorage.getItem('drivease_token');
    const storedUser = localStorage.getItem('drivease_user');

    if (storedToken) {
      setToken(storedToken);
      if (storedUser) {
        try {
          setUser(JSON.parse(storedUser));
        } catch {
          // If stored user parsing fails, reconstruct from JWT
          const payload = parseJwt(storedToken);
          if (payload) {
            setUser({
              email: payload.sub || payload.email,
              role: payload.role || payload.roles?.[0] || 'CUSTOMER',
              name: payload.name || 'User',
            });
          }
        }
      } else {
        const payload = parseJwt(storedToken);
        if (payload) {
          setUser({
            email: payload.sub || payload.email,
            role: payload.role || payload.roles?.[0] || 'CUSTOMER',
            name: payload.name || 'User',
          });
        }
      }
    }

    const handleUnauthorized = () => {
      logout();
    };

    window.addEventListener('auth:unauthorized', handleUnauthorized);
    setLoading(false);

    return () => {
      window.removeEventListener('auth:unauthorized', handleUnauthorized);
    };
  }, []);

  const login = async (credentials) => {
    const response = await authService.login(credentials);
    const data = response.data;
    
    // Support various Spring Boot response structures:
    // { token: "...", user: {...} } OR { jwt: "...", role: "...", email: "..." } OR { accessToken: "..." }
    const receivedToken = data.token || data.jwt || data.accessToken;
    
    if (receivedToken) {
      localStorage.setItem('drivease_token', receivedToken);
      setToken(receivedToken);

      const payload = parseJwt(receivedToken);
      const userData = data.user || {
        id: data.id || payload?.id,
        email: data.email || credentials.email,
        name: data.name || data.fullName || payload?.name || credentials.email.split('@')[0],
        role: data.role || payload?.role || payload?.roles?.[0] || 'CUSTOMER',
        phone: data.phone || data.phoneNumber || '',
      };

      // Normalize role to UPPERCASE
      if (userData.role) {
        userData.role = userData.role.toUpperCase().replace('ROLE_', '');
      }

      localStorage.setItem('drivease_user', JSON.stringify(userData));
      setUser(userData);
      return { success: true, user: userData, token: receivedToken };
    } else {
      throw new Error('No authentication token received from server.');
    }
  };

  const register = async (userData) => {
    // userData contains: { fullName, email, phone, password, role }
    const response = await authService.register(userData);
    return response.data;
  };

  const logout = () => {
    localStorage.removeItem('drivease_token');
    localStorage.removeItem('drivease_user');
    setToken(null);
    setUser(null);
  };

  const updateUser = (updatedData) => {
    const updated = { ...user, ...updatedData };
    setUser(updated);
    localStorage.setItem('drivease_user', JSON.stringify(updated));
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        isAuthenticated: !!token && !!user,
        isCustomer: user?.role === 'CUSTOMER',
        isOwner: user?.role === 'OWNER',
        isAdmin: user?.role === 'ADMIN',
        login,
        register,
        logout,
        updateUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
