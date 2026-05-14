import React, { useState, useEffect } from 'react';
import {
  Search,
  Settings,
  Bell,
  Lock,
  Home,
  Edit,
  RefreshCw,
  Mail,
  User,
  Key,
  Eye,
  EyeOff,
  Save,
  X,
  Globe,
  Volume2
} from 'lucide-react';

// Import translation utility
import { useTranslations } from '../../../../utils/translations';

const ProfilePage = () => {
  // Get translations based on user's language preference
  const t = useTranslations();

  const [userProfile, setUserProfile] = useState({
    username: '',
    email: '',
    name: '',
    profileImage: '',
    websiteLanguage: '',
    voiceLanguage: ''
  });
  const [isLoading, setIsLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({
    username: '',
    email: ''
  });
  const [languageForm, setLanguageForm] = useState({
    websiteLanguage: '',
    voiceLanguage: ''
  });
  const [showLanguageForm, setShowLanguageForm] = useState(false);
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [showPasswordForm, setShowPasswordForm] = useState(false);
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  // Language options
  const languageOptions = [
    { code: 'en', name: t.english, flag: '🇺🇸' },
    { code: 'te', name: t.telugu, flag: '🇮🇳' },
    { code: 'hi', name: t.hindi, flag: '🇮🇳' }
  ];

  const voiceLanguageOptions = [
    { code: 'en-US', name: t.english, flag: '🇺🇸' },
    { code: 'te-IN', name: t.telugu, flag: '🇮🇳' },
    { code: 'hi-IN', name: t.hindi, flag: '🇮🇳' }
  ];

  // Function to test voice
  const testVoice = (voiceCode) => {
    const utterance = new SpeechSynthesisUtterance(
      voiceCode.startsWith('te-') ? 'నమస్కారం! ఇది తెలుగు వాయిస్ టెస్ట్.' :
      voiceCode.startsWith('hi-') ? 'नमस्कार! यह हिंदी आवाज़ परीक्षण है।' :
      'Hello! This is an English voice test.'
    );
    
    const voices = speechSynthesis.getVoices();
    const voice = voices.find(v => v.lang.includes(voiceCode.split('-')[0]));
    if (voice) utterance.voice = voice;
    
    utterance.rate = 0.9;
    utterance.pitch = 1.0;
    speechSynthesis.speak(utterance);
  };

  // Debug function to check token storage
  const checkTokenStorage = () => {
    const token = localStorage.getItem('authToken');
    const sessionToken = sessionStorage.getItem('authToken');
    const userId = sessionStorage.getItem('userId');
    const username = sessionStorage.getItem('username');
    
    console.log('=== Token Storage Debug ===');
    console.log('localStorage authToken:', token);
    console.log('sessionStorage authToken:', sessionToken);
    console.log('sessionStorage userId:', userId);
    console.log('sessionStorage username:', username);
    console.log('localStorage keys:', Object.keys(localStorage));
    console.log('sessionStorage keys:', Object.keys(sessionStorage));
    console.log('==========================');
    
    return token;
  };

  // API endpoint for fetching user profile
  const fetchUserProfile = async () => {
    try {
      setIsLoading(true);
      
      // Debug token storage
      const token = checkTokenStorage();
      
      console.log('Token from localStorage:', token); // Debug log
      
      if (!token) {
        setMessage({ type: 'error', text: 'No authentication token found. Please login again.' });
        console.log('No token found in localStorage');
        return;
      }
      
      console.log('Making request to profile endpoint with token');
      const response = await fetch('http://localhost:8081/api/user/profile', {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        }
      });

      console.log('Response status:', response.status);
      console.log('Response headers:', response.headers);

      if (!response.ok) {
        if (response.status === 401) {
          setMessage({ type: 'error', text: 'Session expired. Please login again.' });
          localStorage.removeItem('authToken');
          return;
        }
        if (response.status === 403) {
          console.log('403 Forbidden - Token might be invalid');
          setMessage({ type: 'error', text: 'Access forbidden. Please login again.' });
          localStorage.removeItem('authToken');
          return;
        }
        throw new Error('Failed to fetch profile data');
      }

      const data = await response.json();
      console.log('Profile data received:', data);
      setUserProfile(data);
      setEditForm({
        username: data.username,
        email: data.email
      });
      setLanguageForm({
        websiteLanguage: data.websiteLanguage || 'en',
        voiceLanguage: data.voiceLanguage || 'en-US'
      });
    } catch (error) {
      console.error('Error fetching profile:', error);
      setMessage({ type: 'error', text: 'Failed to load profile data' });
    } finally {
      setIsLoading(false);
    }
  };

  // API endpoint for updating profile
  const updateProfile = async () => {
    try {
      const token = localStorage.getItem('authToken');
      
      if (!token) {
        setMessage({ type: 'error', text: 'No authentication token found. Please login again.' });
        return;
      }
      
      const response = await fetch('http://localhost:8081/api/user/profile', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(editForm)
      });

      if (!response.ok) {
        if (response.status === 401) {
          setMessage({ type: 'error', text: 'Session expired. Please login again.' });
          localStorage.removeItem('authToken');
          return;
        }
        if (response.status === 409) {
          const errorData = await response.json();
          setMessage({ type: 'error', text: errorData.message });
          return;
        }
        throw new Error('Failed to update profile');
      }

      const updatedData = await response.json();
      setUserProfile(updatedData);
      setIsEditing(false);
      setMessage({ type: 'success', text: t.profileUpdatedSuccessfully });
    } catch (error) {
      console.error('Error updating profile:', error);
      setMessage({ type: 'error', text: t.failedUpdateProfile });
    }
  };

  // API endpoint for updating language preferences
  const updateLanguagePreferences = async () => {
    try {
      const token = localStorage.getItem('authToken');
      
      if (!token) {
        setMessage({ type: 'error', text: t.noAuthToken });
        return;
      }
      
      const response = await fetch('http://localhost:8081/api/user/update-language-preferences', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(languageForm)
      });

      if (!response.ok) {
        if (response.status === 401) {
          setMessage({ type: 'error', text: t.sessionExpired });
          localStorage.removeItem('authToken');
          return;
        }
        throw new Error('Failed to update language preferences');
      }

      const updatedData = await response.json();
      
      // Update session storage with new language preferences
      sessionStorage.setItem('websiteLanguage', languageForm.websiteLanguage);
      sessionStorage.setItem('voiceLanguage', languageForm.voiceLanguage);
      
      // Update user profile state
      setUserProfile(prev => ({
        ...prev,
        websiteLanguage: languageForm.websiteLanguage,
        voiceLanguage: languageForm.voiceLanguage
      }));
      
      setShowLanguageForm(false);
      setMessage({ type: 'success', text: t.languagePreferencesUpdated });
      
      // Reload page to apply new language immediately
      setTimeout(() => {
        window.location.reload();
      }, 1500);
    } catch (error) {
      console.error('Error updating language preferences:', error);
      setMessage({ type: 'error', text: t.failedUpdateLanguages });
    }
  };

  // API endpoint for changing password
  const changePassword = async () => {
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      setMessage({ type: 'error', text: t.passwordsDoNotMatch });
      return;
    }

    try {
      const token = localStorage.getItem('authToken');
      
      if (!token) {
        setMessage({ type: 'error', text: t.noAuthToken });
        return;
      }
      
      const response = await fetch('http://localhost:8081/api/user/change-password', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          currentPassword: passwordForm.currentPassword,
          newPassword: passwordForm.newPassword
        })
      });

      if (!response.ok) {
        if (response.status === 401) {
          const errorData = await response.json();
          if (errorData.message === 'Current password is incorrect') {
            setMessage({ type: 'error', text: t.currentPasswordIncorrect });
          } else {
            setMessage({ type: 'error', text: t.sessionExpired });
            localStorage.removeItem('authToken');
          }
          return;
        }
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to change password');
      }

      setPasswordForm({
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
      });
      setShowPasswordForm(false);
      setMessage({ type: 'success', text: t.passwordChangedSuccessfully });
    } catch (error) {
      console.error('Error changing password:', error);
      setMessage({ type: 'error', text: error.message || t.failedChangePassword });
    }
  };

  useEffect(() => {
    fetchUserProfile();
  }, []);

  useEffect(() => {
    if (message.text) {
      const timer = setTimeout(() => {
        setMessage({ type: '', text: '' });
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [message]);

  const handleEditSubmit = (e) => {
    e.preventDefault();
    updateProfile();
  };

  const handlePasswordSubmit = (e) => {
    e.preventDefault();
    changePassword();
  };

  const handleLanguageSubmit = (e) => {
    e.preventDefault();
    updateLanguagePreferences();
  };

  const handleCancelEdit = () => {
    setIsEditing(false);
    setEditForm({
      username: userProfile.username,
      email: userProfile.email
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50">
      {/* Header */}
      <header>
        <div>
          <div className="p-4 sm:p-6">
            <div className="relative z-10">
              <div className="mb-4 sm:mb-6">
                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-800 mb-2 sm:mb-4">{t.profile}</h1>
                <p className="text-sm sm:text-base text-gray-600">
                  {t.manageAccount}
                </p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6 lg:py-8">
        {/* Messages */}
        {message.text && (
          <div className={`mb-6 p-4 rounded-lg ${
            message.type === 'success' ? 'bg-green-100 text-green-800 border border-green-200' : 
            'bg-red-100 text-red-800 border border-red-200'
          }`}>
            {message.text}
          </div>
        )}

        {/* Loading State */}
        {isLoading ? (
          <div className="flex justify-center items-center py-12">
            <RefreshCw className="w-8 h-8 animate-spin text-green-600" />
            <span className="ml-2 text-gray-600">{t.loadingProfile}</span>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Profile Information Card */}
            <div className="bg-white p-4 sm:p-6 rounded-lg shadow-sm">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl sm:text-2xl font-semibold text-gray-900">{t.profileInformation}</h2>
                {!isEditing && (
                  <button
                    onClick={() => setIsEditing(true)}
                    className="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm"
                  >
                    <Edit className="w-4 h-4" />
                    <span>{t.edit}</span>
                  </button>
                )}
              </div>

              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6 mb-6">
                <div className="w-16 h-16 sm:w-20 sm:h-20 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-xl sm:text-2xl font-bold text-green-600">
                    {userProfile.username ? userProfile.username.charAt(0).toUpperCase() : 'U'}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-lg sm:text-xl font-bold text-gray-900">{userProfile.username || 'User'}</h3>
                  <p className="text-sm sm:text-base text-gray-600">{userProfile.role || 'Farmer'} Account</p>
                </div>
              </div>

              {isEditing ? (
                <form onSubmit={handleEditSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {t.username}
                    </label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                      <input
                        type="text"
                        value={editForm.username}
                        onChange={(e) => setEditForm({ ...editForm, username: e.target.value })}
                        className="w-full pl-10 pr-4 py-2 sm:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-sm sm:text-base"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {t.emailAddress}
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                      <input
                        type="email"
                        value={editForm.email}
                        onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
                        className="w-full pl-10 pr-4 py-2 sm:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-sm sm:text-base"
                        required
                      />
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3 pt-4">
                    <button
                      type="submit"
                      className="flex items-center justify-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm"
                    >
                      <Save className="w-4 h-4" />
                      <span>{t.save} Changes</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleCancelEdit}
                      className="flex items-center justify-center space-x-2 px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors text-sm"
                    >
                      <X className="w-4 h-4" />
                      <span>{t.cancel}</span>
                    </button>
                  </div>
                </form>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">{t.username}</label>
                    <p className="text-sm sm:text-base text-gray-900">{userProfile.username || t.notSet}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">{t.emailAddress}</label>
                    <p className="text-sm sm:text-base text-gray-900">{userProfile.email || t.notSet}</p>
                  </div>
                </div>
              )}
            </div>

            {/* Language Settings Card */}
            <div className="bg-white p-4 sm:p-6 rounded-lg shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 className="text-xl sm:text-2xl font-semibold text-gray-900">{t.languageSettings}</h2>
                  <p className="text-sm text-gray-600 mt-1">{t.languageSettingsDescription}</p>
                </div>
                {!showLanguageForm && (
                  <button
                    onClick={() => setShowLanguageForm(true)}
                    className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm"
                  >
                    <Globe className="w-4 h-4" />
                    <span>{t.edit}</span>
                  </button>
                )}
              </div>

              {showLanguageForm ? (
                <form onSubmit={handleLanguageSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {t.websiteLanguage}
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {languageOptions.map((lang) => (
                        <button
                          key={lang.code}
                          type="button"
                          onClick={() => setLanguageForm({ ...languageForm, websiteLanguage: lang.code })}
                          className={`p-3 rounded-lg border-2 transition-all duration-200 text-left ${
                            languageForm.websiteLanguage === lang.code
                              ? 'border-blue-500 bg-blue-50'
                              : 'border-gray-200 hover:border-gray-300'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <span className="text-2xl">{lang.flag}</span>
                            <span className="font-medium text-gray-800">{lang.name}</span>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {t.voiceLanguage}
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {voiceLanguageOptions.map((lang) => (
                        <div key={lang.code} className="relative">
                          <button
                            type="button"
                            onClick={() => setLanguageForm({ ...languageForm, voiceLanguage: lang.code })}
                            className={`w-full p-3 rounded-lg border-2 transition-all duration-200 text-left ${
                              languageForm.voiceLanguage === lang.code
                                ? 'border-green-500 bg-green-50'
                                : 'border-gray-200 hover:border-gray-300'
                            }`}
                          >
                            <div className="flex items-center gap-3">
                              <span className="text-2xl">{lang.flag}</span>
                              <span className="font-medium text-gray-800">{lang.name}</span>
                            </div>
                          </button>
                          <button
                            type="button"
                            onClick={() => testVoice(lang.code)}
                            className="absolute top-2 right-2 p-1.5 bg-gray-100 hover:bg-gray-200 rounded-full transition-colors"
                            title={t.testVoice}
                          >
                            <Volume2 className="w-4 h-4 text-gray-600" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3 pt-4">
                    <button
                      type="submit"
                      className="flex items-center justify-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm"
                    >
                      <Save className="w-4 h-4" />
                      <span>{t.updateLanguageSettings}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setShowLanguageForm(false);
                        setLanguageForm({
                          websiteLanguage: userProfile.websiteLanguage || 'en',
                          voiceLanguage: userProfile.voiceLanguage || 'en-US'
                        });
                      }}
                      className="flex items-center justify-center space-x-2 px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors text-sm"
                    >
                      <X className="w-4 h-4" />
                      <span>{t.cancel}</span>
                    </button>
                  </div>
                </form>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">{t.websiteLanguage}</label>
                    <p className="text-sm sm:text-base text-gray-900">
                      {languageOptions.find(lang => lang.code === userProfile.websiteLanguage)?.name || t.english}
                    </p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">{t.voiceLanguage}</label>
                    <p className="text-sm sm:text-base text-gray-900">
                      {voiceLanguageOptions.find(lang => lang.code === userProfile.voiceLanguage)?.name || t.english}
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Password Reset Card */}
            <div className="bg-white p-4 sm:p-6 rounded-lg shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 className="text-xl sm:text-2xl font-semibold text-gray-900">{t.passwordSecurity}</h2>
                  <p className="text-sm text-gray-600 mt-1">{t.managePassword}</p>
                </div>
                {!showPasswordForm && (
                  <button
                    onClick={() => setShowPasswordForm(true)}
                    className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm"
                  >
                    <Key className="w-4 h-4" />
                    <span>{t.changePassword}</span>
                  </button>
                )}
              </div>

              {showPasswordForm ? (
                <form onSubmit={handlePasswordSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Current Password
                    </label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                      <input
                        type={showCurrentPassword ? "text" : "password"}
                        value={passwordForm.currentPassword}
                        onChange={(e) => setPasswordForm({ ...passwordForm, currentPassword: e.target.value })}
                        className="w-full pl-10 pr-12 py-2 sm:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm sm:text-base"
                        required
                      />
                      <button
                        type="button"
                        onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                      >
                        {showCurrentPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      New Password
                    </label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                      <input
                        type={showNewPassword ? "text" : "password"}
                        value={passwordForm.newPassword}
                        onChange={(e) => setPasswordForm({ ...passwordForm, newPassword: e.target.value })}
                        className="w-full pl-10 pr-12 py-2 sm:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm sm:text-base"
                        required
                        minLength="6"
                      />
                      <button
                        type="button"
                        onClick={() => setShowNewPassword(!showNewPassword)}
                        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                      >
                        {showNewPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Confirm New Password
                    </label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                      <input
                        type={showConfirmPassword ? "text" : "password"}
                        value={passwordForm.confirmPassword}
                        onChange={(e) => setPasswordForm({ ...passwordForm, confirmPassword: e.target.value })}
                        className="w-full pl-10 pr-12 py-2 sm:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm sm:text-base"
                        required
                        minLength="6"
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                      >
                        {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3 pt-4">
                    <button
                      type="submit"
                      className="flex items-center justify-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm"
                    >
                      <Save className="w-4 h-4" />
                      <span>Update Password</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setShowPasswordForm(false);
                        setPasswordForm({
                          currentPassword: '',
                          newPassword: '',
                          confirmPassword: ''
                        });
                      }}
                      className="flex items-center justify-center space-x-2 px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors text-sm"
                    >
                      <X className="w-4 h-4" />
                      <span>Cancel</span>
                    </button>
                  </div>
                </form>
              ) : (
                <div className="space-y-3">
                  <div className="flex items-center text-sm text-gray-600">
                    <Lock className="w-4 h-4 mr-2" />
                    <span>Password last changed: Never</span>
                  </div>
                  <p className="text-sm text-gray-500">
                    For security, we recommend changing your password regularly.
                  </p>
                </div>
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default ProfilePage;