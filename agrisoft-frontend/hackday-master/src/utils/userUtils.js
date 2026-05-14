// Utility function to check if user is first-time login based on voiceLanguage
export const isFirstTimeUser = (user) => {
  return user.voiceLanguage == null || user.voiceLanguage === '' || user.voiceLanguage === undefined;
};

// Function to get user's first-time status from session storage
export const getFirstTimeStatusFromSession = () => {
  const voiceLanguage = sessionStorage.getItem('voiceLanguage');
  return voiceLanguage == null || voiceLanguage === '' || voiceLanguage === 'null';
};

// Function to update session storage after language setup
export const updateSessionAfterLanguageSetup = (websiteLanguage, voiceLanguage) => {
  sessionStorage.setItem('websiteLanguage', websiteLanguage);
  sessionStorage.setItem('voiceLanguage', voiceLanguage);
  sessionStorage.setItem('isFirstTimeLogin', 'false');
};