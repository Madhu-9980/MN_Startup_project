import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const ProtectedRoute = ({ children }) => {
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('authToken');
    const isFirstTimeLogin = sessionStorage.getItem('isFirstTimeLogin');

    // Check if user is authenticated
    if (!token) {
      navigate('/auth');
      return;
    }

    // Check if it's first time login and redirect to language setup
    if (isFirstTimeLogin === 'true') {
      navigate('/language-setup');
      return;
    }
  }, [navigate]);

  const token = localStorage.getItem('authToken');
  const isFirstTimeLogin = sessionStorage.getItem('isFirstTimeLogin');

  // Don't render children if not authenticated or first time login
  if (!token || isFirstTimeLogin === 'true') {
    return <div>Loading...</div>;
  }

  return children;
};

export default ProtectedRoute;