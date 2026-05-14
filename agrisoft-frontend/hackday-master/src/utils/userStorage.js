// Utility functions for managing user data in session/local storage

/**
 * Set user name in session storage (compatible with your structure)
 * @param {string} name - User's name
 */
export const setUserName = (name) => {
  if (name && name.trim()) {
    sessionStorage.setItem('username', name.trim()); // Using your 'username' key
    // Also dispatch a custom event to notify components
    window.dispatchEvent(new CustomEvent('userNameChanged', { detail: { userName: name.trim() } }));
  }
};

/**
 * Get user name from storage based on your specific session storage structure
 * @returns {string} User's name or 'Farmer' as default
 */
export const getUserName = () => {
  // Try to get username from your specific session storage structure
  const username = sessionStorage.getItem('username');
  if (username && username !== 'null' && username !== 'undefined') {
    return username;
  }
  
  // Try other common userName keys
  const sessionUserName = sessionStorage.getItem('userName') || 
                         sessionStorage.getItem('user_name') ||
                         sessionStorage.getItem('currentUserName');
  
  if (sessionUserName && sessionUserName !== 'null' && sessionUserName !== 'undefined') {
    return sessionUserName;
  }
  
  // Try localStorage as fallback
  const localUserName = localStorage.getItem('username') ||
                       localStorage.getItem('userName') || 
                       localStorage.getItem('user_name') ||
                       localStorage.getItem('currentUserName');
  
  if (localUserName && localUserName !== 'null' && localUserName !== 'undefined') {
    return localUserName;
  }
  
  // Try to extract from user objects
  try {
    const sessionUser = sessionStorage.getItem('user') || sessionStorage.getItem('currentUser');
    if (sessionUser) {
      const userData = JSON.parse(sessionUser);
      const extractedName = userData.username || userData.name || userData.firstName || userData.displayName;
      if (extractedName) {
        return extractedName;
      }
    }
    
    const localUser = localStorage.getItem('user') || localStorage.getItem('currentUser');
    if (localUser) {
      const userData = JSON.parse(localUser);
      const extractedName = userData.username || userData.name || userData.firstName || userData.displayName;
      if (extractedName) {
        return extractedName;
      }
    }
  } catch (error) {
    console.log('Could not parse user data from storage:', error);
  }
  
  return 'Farmer'; // Default fallback
};

/**
 * Set complete user data in session storage (compatible with your structure)
 * @param {Object} userData - User data object
 */
export const setUserData = (userData) => {
  if (userData) {
    // Set individual keys as per your structure
    if (userData.username) sessionStorage.setItem('username', userData.username);
    if (userData.userId) sessionStorage.setItem('userId', userData.userId);
    if (userData.role) sessionStorage.setItem('role', userData.role);
    if (userData.applicationId) sessionStorage.setItem('applicationId', userData.applicationId);
    
    // Also set as user object for compatibility
    sessionStorage.setItem('currentUser', JSON.stringify(userData));
    
    // Extract and set userName if available
    const name = userData.username || userData.name || userData.firstName || userData.displayName;
    if (name) {
      setUserName(name);
    }
  }
};

/**
 * Get complete user data from storage (based on your session storage structure)
 * @returns {Object|null} User data object or null
 */
export const getUserData = () => {
  try {
    // Get individual fields from your session storage structure
    const username = sessionStorage.getItem('username');
    const userId = sessionStorage.getItem('userId');
    const role = sessionStorage.getItem('role');
    const applicationId = sessionStorage.getItem('applicationId');
    
    // If we have individual fields, construct user object
    if (username || userId || role || applicationId) {
      return {
        username: username || undefined,
        userId: userId || undefined,
        role: role || undefined,
        applicationId: applicationId || undefined
      };
    }
    
    // Try to get from stored user objects as fallback
    const sessionUser = sessionStorage.getItem('currentUser') || sessionStorage.getItem('user');
    if (sessionUser) {
      return JSON.parse(sessionUser);
    }
    
    const localUser = localStorage.getItem('currentUser') || localStorage.getItem('user');
    if (localUser) {
      return JSON.parse(localUser);
    }
  } catch (error) {
    console.log('Could not parse user data:', error);
  }
  
  return null;
};

/**
 * Clear user data from storage (based on your session storage structure)
 */
export const clearUserData = () => {
  // Clear your specific session storage keys
  sessionStorage.removeItem('username');
  sessionStorage.removeItem('userId');
  sessionStorage.removeItem('role');
  sessionStorage.removeItem('applicationId');
  
  // Clear other common keys
  sessionStorage.removeItem('userName');
  sessionStorage.removeItem('user_name');
  sessionStorage.removeItem('currentUserName');
  sessionStorage.removeItem('currentUser');
  sessionStorage.removeItem('user');
  
  // Clear local storage
  localStorage.removeItem('username');
  localStorage.removeItem('userName');
  localStorage.removeItem('user_name');
  localStorage.removeItem('currentUserName');
  localStorage.removeItem('currentUser');
  localStorage.removeItem('user');
  
  // Dispatch event
  window.dispatchEvent(new CustomEvent('userNameChanged', { detail: { userName: 'Farmer' } }));
};

/**
 * Initialize user name from login/auth process (compatible with your structure)
 * @param {string|Object} userInfo - Either a name string or user object
 */
export const initializeUser = (userInfo) => {
  if (typeof userInfo === 'string') {
    setUserName(userInfo);
  } else if (typeof userInfo === 'object' && userInfo !== null) {
    setUserData(userInfo);
  }
};

// Additional utility functions specific to your session storage structure

/**
 * Get user role from session storage
 * @returns {string} User's role or null
 */
export const getUserRole = () => {
  return sessionStorage.getItem('role');
};

/**
 * Get user ID from session storage
 * @returns {string} User's ID or null
 */
export const getUserId = () => {
  return sessionStorage.getItem('userId');
};

/**
 * Get application ID from session storage
 * @returns {string} Application ID or null
 */
export const getApplicationId = () => {
  return sessionStorage.getItem('applicationId');
};

/**
 * Check if user is a farmer based on role
 * @returns {boolean} True if user role is 'farmer'
 */
export const isFarmer = () => {
  return getUserRole() === 'farmer';
};

/**
 * Get a personalized greeting based on user data
 * @returns {string} Personalized greeting message
 */
export const getPersonalizedGreeting = () => {
  const name = getUserName();
  const role = getUserRole();
  
  if (name === 'Farmer') {
    return "Hello! I'm Jini, your intelligent farming friend.";
  }
  
  if (role === 'farmer') {
    return `Hello ${name}! I'm Jini, your intelligent farming companion. Ready to help you grow your farm!`;
  }
  
  return `Hello ${name}! I'm Jini, your intelligent farming friend. How can I help you today?`;
};