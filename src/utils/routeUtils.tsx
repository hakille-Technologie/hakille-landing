import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuthStore } from '@/providers/AuthProvider';

export const renderProtectedRoute = (component: JSX.Element) => {
  const ProtectedRoute = () => {
    const { user } = useAuthStore();

    if (!user) {
      return <Navigate to="/login" replace />;
    }

    return component;
  };

  return <ProtectedRoute />;
};
