
import React, { useState } from 'react';
import AuthCard from './AuthCard';
import { useNavigate } from 'react-router-dom';
import './auth.css';

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || 'http://localhost:8081';
const LOGIN_URL = `${BACKEND_URL}/api/auth/login`;
const REGISTER_URL = `${BACKEND_URL}/api/auth/register`;


function Login() {
  const [currentView, setCurrentView] = useState('login');
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const navigate = useNavigate();

  const handleViewTransition = (view) => {
    setCurrentView(view);
    setIsSuccess(false);
    setErrorMessage(''); // Clear error when switching views
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData.entries());
    setIsLoading(true);
    setErrorMessage(''); // Clear previous errors
  
    try {
      let response;
      if (currentView === 'login') {
        response = await fetch(LOGIN_URL, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            username: data.username, 
            password: data.password,
          }),
        });
      } else if (currentView === 'register') {
        response = await fetch(REGISTER_URL, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            username: data.username,
            email: data.email,
            phone: data.phone,
            password: data.password,
            role: data.role,
          }),
        });
      }
  
      const textResponse = await response.text();
      let responseData;
      try {
        responseData = textResponse ? JSON.parse(textResponse) : {};
      } catch (e) {
        responseData = { message: textResponse };
      }

      if (response.ok) {
        setIsSuccess(true);
        console.log('Success:', responseData);
  
        if (currentView === 'register'){
          setTimeout(() => {
            setCurrentView("login");
            setIsSuccess(false);
          }, 1500);
        }
        else if (currentView === 'login') {
          console.log('Login response data:', responseData); // Debug log
          
          const token = responseData.token;
          const user = responseData.user;
          
          if (!token) {
            console.error('No token received from server');
            setErrorMessage('Login failed: No authentication token received');
            return;
          }
          
          if (!user) {
            console.error('No user data received from server');
            setErrorMessage('Login failed: No user data received');
            return;
          }
          
          const role = user.role ? user.role.toLowerCase() : '';
          const id = user.id;
          const concatenatedId = user.concatenatedId;
          const username = user.username;
          
          console.log('Extracted data - Token:', token ? 'Present' : 'Missing');
          console.log('User data:', user);
          
          // Store JWT token in localStorage for authentication
          localStorage.setItem("authToken", token);
          
          // Store user data in sessionStorage for app state
          sessionStorage.setItem("userId", id);
          sessionStorage.setItem("applicationId", concatenatedId);
          sessionStorage.setItem("username", username);
          sessionStorage.setItem("role", role);
          
          // Verify token was stored
          const storedToken = localStorage.getItem("authToken");
          console.log('Token stored in localStorage:', storedToken ? 'Success' : 'Failed');
          
          console.log('User Role:', role);
          console.log('Application ID:', concatenatedId);
          console.log('Token length:', token.length);
          
          setTimeout(() => {
            if (role === 'farmer') {
              navigate('/home');
            } else if (role === 'vet') {
              navigate('/vet');
            } else if (role === 'dairy') {
              navigate('/dairy');
            }
          }, 1000);
        }
      } else {
        setIsSuccess(false);
        setErrorMessage(responseData.message || 'Login/Registration failed. Please try again.'); 
      }
    } catch (error) {
      console.error('Error:', error);
      setIsSuccess(false);
      if (error instanceof TypeError && error.message === 'Failed to fetch') {
        setErrorMessage('Cannot connect to server. Is the backend running?');
      } else {
        setErrorMessage('Something went wrong. Please try again.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen w-full flex items-center justify-center relative"
      style={{
        backgroundImage: "url('https://res.cloudinary.com/dpkfy8lm7/image/upload/v1760165446/ig_1_pfzycg.jpg')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }}
    >
      <div className="absolute inset-0 bg-black/30 backdrop-blur-[0px]" />
      
      <div className="relative w-full max-w-md mx-auto px-4">
        <AuthCard 
          currentView={currentView}
          onViewChange={handleViewTransition}
          onSubmit={handleSubmit}
          isLoading={isLoading}
          isSuccess={isSuccess}
          errorMessage={errorMessage}
        />
      </div>
    </div>
  );
}

export default Login;
