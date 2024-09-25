import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function ProtectedRoute({ children, adminOnly = false }) {
  const { currentUser, isAdmin } = useAuth();

  if (!currentUser) {
    return <Navigate to="/login" />; // Redirect to login if not logged in
  }

  if (adminOnly && !isAdmin) {
    return <Navigate to="/" />; // Redirect to homepage if the user is not an admin
  }

  return children; // Render the component if conditions are met
}
