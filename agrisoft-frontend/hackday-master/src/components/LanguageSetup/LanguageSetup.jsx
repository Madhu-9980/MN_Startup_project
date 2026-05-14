import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle, Globe, Mic, Sparkles } from 'lucide-react';
import Confetti from 'react-confetti';
import { useWindowSize } from 'react-use';

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || 'http://localhost:8081';

// Language translations for UI
const translations = {
  en: {
    backButton: 'Back',
    companyName: 'AgriSoft',
    step: 'Step',
    of: 'of',
    websiteTitle: 'Choose Your Website Language',
    websiteSubtitle: 'Select your preferred language for the interface',
    voiceTitle: 'Choose Your Voice Language',
    voiceSubtitle: 'Select your preferred language for voice interactions with Jini',
    nextButton: 'Next: Choose Voice Language',
    completeButton: 'Complete Setup',
    saving: 'Saving...',
    voicePlaying: 'Voice playing...',
    congratulations: 'Congratulations! 🎉',
    successMessage: 'Your language preferences have been saved successfully!',
    redirecting: 'Redirecting you to your dashboard...'
  },
  te: {
    backButton: 'వెనుకకు',
    companyName: 'AgriSoft',
    step: 'దశ',
    of: 'లో',
    websiteTitle: 'మీ వెబ్‌సైట్ భాషను ఎంచుకోండి',
    websiteSubtitle: 'ఇంటర్‌ఫేస్ కోసం మీ ఇష్టపడే భాషను ఎంచుకోండి',
    voiceTitle: 'మీ వాయిస్ భాషను ఎంచుకోండి',
    voiceSubtitle: 'జినీతో వాయిస్ ఇంటరాక్షన్‌ల కోసం మీ ఇష్టపడే భాషను ఎంచుకోండి',
    nextButton: 'తరువాత: వాయిస్ భాష ఎంచుకోండి',
    completeButton: 'సెటప్ పూర్తి చేయండి',
    saving: 'సేవ్ చేస్తోంది...',
    voicePlaying: 'వాయిస్ ప్లే అవుతోంది...',
    congratulations: 'అభినందనలు! 🎉',
    successMessage: 'మీ భాష ప్రాధాన్యతలు విజయవంతంగా సేవ్ చేయబడ్డాయి!',
    redirecting: 'మిమ్మల్ని మీ డ్యాష్‌బోర్డ్‌కు రీడైరెక్ట్ చేస్తోంది...'
  },
  hi: {
    backButton: 'वापस',
    companyName: 'AgriSoft',
    step: 'चरण',
    of: 'का',
    websiteTitle: 'अपनी वेबसाइट भाषा चुनें',
    websiteSubtitle: 'इंटरफेस के लिए अपनी पसंदीदा भाषा चुनें',
    voiceTitle: 'अपनी आवाज़ भाषा चुनें',
    voiceSubtitle: 'जिनी के साथ आवाज़ इंटरैक्शन के लिए अपनी पसंदीदा भाषा चुनें',
    nextButton: 'अगला: आवाज़ भाषा चुनें',
    completeButton: 'सेटअप पूरा करें',
    saving: 'सेव कर रहे हैं...',
    voicePlaying: 'आवाज़ बज रही है...',
    congratulations: 'बधाई हो! 🎉',
    successMessage: 'आपकी भाषा प्राथमिकताएं सफलतापूर्वक सेव हो गई हैं!',
    redirecting: 'आपको आपके डैशबोर्ड पर रीडायरेक्ट कर रहे हैं...'
  }
};

const LanguageSetup = () => {
  const navigate = useNavigate();
  const { width, height } = useWindowSize();
  const [currentStep, setCurrentStep] = useState(1); // 1: Website Language, 2: Voice Language, 3: Completion
  const [selectedWebsiteLanguage, setSelectedWebsiteLanguage] = useState('');
  const [selectedVoiceLanguage, setSelectedVoiceLanguage] = useState('');
  const [currentUILanguage, setCurrentUILanguage] = useState('en'); // Track current UI language
  const [isLoading, setIsLoading] = useState(false);
  const [showCelebration, setShowCelebration] = useState(false);
  const [isAuthenticating, setIsAuthenticating] = useState(true); // Check authentication status
  const [isVoicePlaying, setIsVoicePlaying] = useState(false); // Track voice playback status

  // Get current translations based on UI language
  const t = translations[currentUILanguage] || translations.en;

  // Debug authentication state and redirect if not authenticated
  useEffect(() => {
    const token = localStorage.getItem('authToken');
    const userId = sessionStorage.getItem('userId');
    const username = sessionStorage.getItem('username');
    const role = sessionStorage.getItem('role');
    
    console.log('Authentication state check:');
    console.log('- Auth token:', token ? `${token.substring(0, 20)}...` : 'null');
    console.log('- User ID:', userId);
    console.log('- Username:', username);
    console.log('- Role:', role);
    
    // If no authentication found, redirect to login
    if (!token || !userId) {
      console.log('No authentication found, redirecting to login');
      navigate('/auth');
      return;
    }
    
    // Authentication verified
    setIsAuthenticating(false);
  }, [navigate]);

  // Ensure voices are loaded and pre-cache for immediate response
  useEffect(() => {
    let voicesLoaded = false;
    
    const loadVoices = () => {
      const voices = speechSynthesis.getVoices();
      
      if (voices.length > 0 && !voicesLoaded) {
        voicesLoaded = true;
        console.log('Voices loaded immediately:', voices.length);
        
        // Log available languages and voice quality
        const languages = [...new Set(voices.map(v => v.lang))].sort();
        console.log('Available languages:', languages);
        
        // Categorize voices by quality (cloud vs local)
        const cloudVoices = voices.filter(v => v.localService === false);
        const localVoices = voices.filter(v => v.localService === true);
        console.log('Cloud voices (high quality):', cloudVoices.length);
        console.log('Local voices:', localVoices.length);
        
        // Check specific language support with quality info
        const teluguVoices = voices.filter(v => v.lang.includes('te'));
        const hindiVoices = voices.filter(v => v.lang.includes('hi'));
        const englishVoices = voices.filter(v => v.lang.includes('en'));
        
        console.log('Telugu voices:', teluguVoices.map(v => ({ name: v.name, lang: v.lang, quality: v.localService ? 'local' : 'cloud' })));
        console.log('Hindi voices:', hindiVoices.map(v => ({ name: v.name, lang: v.lang, quality: v.localService ? 'local' : 'cloud' })));
        console.log('English voices (premium):', englishVoices.filter(v => !v.localService).map(v => v.name));
        
        // Pre-initialize speech synthesis for instant response
        const warmUpUtterance = new SpeechSynthesisUtterance('');
        warmUpUtterance.volume = 0;
        warmUpUtterance.rate = 1;
        warmUpUtterance.pitch = 1;
        
        try {
          speechSynthesis.speak(warmUpUtterance);
          console.log('Speech synthesis pre-warmed for instant response');
        } catch (error) {
          console.warn('Pre-warm failed:', error);
        }
      }
      
      if (voices.length === 0) {
        speechSynthesis.addEventListener('voiceschanged', loadVoices);
      }
    };
    
    // Immediate loading attempts
    loadVoices();
    
    // Force voice loading for different browsers
    if (speechSynthesis.getVoices().length === 0) {
      speechSynthesis.addEventListener('voiceschanged', loadVoices);
      
      // Additional trigger for some browsers
      setTimeout(() => {
        if (!voicesLoaded) {
          loadVoices();
        }
      }, 50);
    }
    
    return () => {
      speechSynthesis.removeEventListener('voiceschanged', loadVoices);
    };
  }, []);

  // Function to play voice confirmation with immediate response
  const playVoiceConfirmation = (voiceCode) => {
    const selectedVoice = voiceLanguages.find(lang => lang.code === voiceCode);
    if (selectedVoice && selectedVoice.confirmText) {
      // Cancel any ongoing speech immediately
      speechSynthesis.cancel();
      
      // Set voice playing state
      setIsVoicePlaying(true);
      
      const utterance = new SpeechSynthesisUtterance(selectedVoice.confirmText);
      
      // Optimized voice parameters for realistic sound
      utterance.rate = 0.85; // Natural speaking pace
      utterance.pitch = 0.95; // Natural pitch for female voice
      utterance.volume = 0.9; // Slightly softer volume
      
      // Find appropriate high-quality voice for the language
      const voices = speechSynthesis.getVoices();
      let voice;
      
      // Language-specific voice selection prioritizing quality and naturalness
      if (voiceCode.startsWith('te-')) {
        // For Telugu - prioritize high-quality voices
        voice = voices.find(v => v.lang === 'te-IN' && v.localService === false) || // Cloud voices first
                voices.find(v => v.lang === 'te-IN') ||
                voices.find(v => v.lang.includes('te') && v.localService === false) ||
                voices.find(v => v.lang.includes('te')) ||
                voices.find(v => v.lang === 'hi-IN' && v.localService === false) || // High-quality Hindi fallback
                voices.find(v => v.lang === 'hi-IN') ||
                voices[0];
        
        utterance.lang = voices.some(v => v.lang.includes('te')) ? 'te-IN' : 'hi-IN';
        // Adjust for Telugu - slightly slower and clearer
        utterance.rate = 0.8;
        utterance.pitch = 0.9;
        
      } else if (voiceCode.startsWith('hi-')) {
        // For Hindi - prioritize natural sounding voices
        voice = voices.find(v => v.lang === 'hi-IN' && v.localService === false) || // Cloud voices
                voices.find(v => v.lang === 'hi-IN' && 
                  (v.name.toLowerCase().includes('female') || 
                   v.name.toLowerCase().includes('priya') ||
                   v.name.toLowerCase().includes('kalpana'))) ||
                voices.find(v => v.lang === 'hi-IN') ||
                voices.find(v => v.lang.includes('hi')) ||
                voices[0];
        
        utterance.lang = 'hi-IN';
        // Optimize for Hindi pronunciation
        utterance.rate = 0.82;
        utterance.pitch = 0.92;
        
      } else {
        // For English - select premium quality voices
        voice = voices.find(v => 
          v.lang.includes('en-US') && v.localService === false &&
          (v.name.toLowerCase().includes('samantha') || 
           v.name.toLowerCase().includes('alex') ||
           v.name.toLowerCase().includes('susan') ||
           v.name.toLowerCase().includes('karen') ||
           v.name.toLowerCase().includes('victoria'))
        ) ||
        voices.find(v => v.lang === 'en-US' && v.localService === false) || // Any cloud English
        voices.find(v => v.lang.includes('en-US')) ||
        voices.find(v => v.lang.includes('en')) ||
        voices[0];
        
        utterance.lang = 'en-US';
        // English optimization
        utterance.rate = 0.88;
        utterance.pitch = 0.98;
      }
      
      if (voice) {
        utterance.voice = voice;
        console.log('Selected voice:', voice.name, '(', voice.lang, ') - Local:', voice.localService);
      }
      
      // Minimal error handling to avoid delays
      utterance.onerror = (event) => {
        console.error('Speech synthesis error:', event.error);
        setIsVoicePlaying(false); // Reset voice playing state on error
      };
      
      utterance.onstart = () => {
        console.log('Started speaking:', voiceCode);
        setIsVoicePlaying(true); // Ensure voice playing state is set
      };
      
      utterance.onend = () => {
        console.log('Speech completed:', voiceCode);
        setIsVoicePlaying(false); // Reset voice playing state when done
      };
      
      // Speak immediately without any delay
      try {
        speechSynthesis.speak(utterance);
        console.log('Speaking immediately:', selectedVoice.confirmText);
      } catch (error) {
        console.error('Error speaking:', error);
        setIsVoicePlaying(false); // Reset state on error
        // Immediate fallback without delay
        const fallbackUtterance = new SpeechSynthesisUtterance(selectedVoice.confirmText);
        fallbackUtterance.rate = 0.9;
        fallbackUtterance.pitch = 1.0;
        fallbackUtterance.lang = utterance.lang;
        fallbackUtterance.onend = () => setIsVoicePlaying(false);
        speechSynthesis.speak(fallbackUtterance);
      }
    }
  };

  // Handle website language selection with immediate UI update
  const handleWebsiteLanguageSelect = (languageCode) => {
    setSelectedWebsiteLanguage(languageCode);
    setCurrentUILanguage(languageCode); // Update UI language immediately
  };

  // Handle voice language selection with voice confirmation
  const handleVoiceLanguageSelect = (languageCode) => {
    setSelectedVoiceLanguage(languageCode);
    playVoiceConfirmation(languageCode); // Play confirmation in selected language
  };

  const websiteLanguages = [
    { code: 'en', name: 'English', flag: '🇺🇸' },
    { code: 'te', name: 'తెలుగు (Telugu)', flag: '🇮🇳' },
    { code: 'hi', name: 'हिंदी (Hindi)', flag: '🇮🇳' }
  ];

  const voiceLanguages = [
    { 
      code: 'en-US', 
      name: 'English', 
      flag: '🇺🇸', 
      confirmText: 'Perfect! You have selected English as your voice language.' 
    },
    { 
      code: 'te-IN', 
      name: 'తెలుగు (Telugu)', 
      flag: '🇮🇳', 
      confirmText: 'అద్భుతం! మీరు తెలుగు భాష ఎంచుకున్నారు.' 
    },
    { 
      code: 'hi-IN', 
      name: 'हिंदी (Hindi)', 
      flag: '🇮🇳', 
      confirmText: 'बेहतरीन! आपने हिंदी भाषा चुनी है।' 
    }
  ];

  const handleWebsiteLanguageNext = () => {
    if (selectedWebsiteLanguage) {
      setCurrentStep(2);
    }
  };

  const handleVoiceLanguageSave = async () => {
    if (!selectedVoiceLanguage) return;

    setIsLoading(true);
    try {
      const token = localStorage.getItem('authToken');
      console.log('Auth token from localStorage:', token ? `${token.substring(0, 20)}...` : 'null');
      
      if (!token) {
        console.error('No auth token found in localStorage');
        setIsLoading(false);
        return;
      }
      
      console.log('Making request to update language preferences');
      const response = await fetch(`${BACKEND_URL}/api/user/update-language-preferences`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          websiteLanguage: selectedWebsiteLanguage,
          voiceLanguage: selectedVoiceLanguage
        })
      });

      console.log('Response status:', response.status);
      console.log('Response headers:', [...response.headers.entries()]);
      
      if (response.ok) {
        const data = await response.json();
        console.log('Language preferences updated successfully:', data);
        
        // Update session storage with new user data
        const user = data.user;
        sessionStorage.setItem('websiteLanguage', user.websiteLanguage);
        sessionStorage.setItem('voiceLanguage', user.voiceLanguage);
        sessionStorage.setItem('isFirstTimeLogin', 'false');

        // Show celebration
        setShowCelebration(true);
        setCurrentStep(3);

        // Navigate to home after celebration
        setTimeout(() => {
          navigate('/home');
        }, 4000);
      } else {
        console.error('Failed to update language preferences');
        console.error('Response status:', response.status);
        console.error('Response statusText:', response.statusText);
        
        // Try to get error message from response
        try {
          const errorData = await response.text();
          console.error('Response body:', errorData);
        } catch (e) {
          console.error('Could not read response body:', e);
        }
      }
    } catch (error) {
      console.error('Error updating language preferences:', error);
      console.error('Error details:', error.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleBack = () => {
    if (currentStep === 1) {
      navigate('/auth');
    } else if (currentStep === 2) {
      setCurrentStep(1);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 flex flex-col">
      {showCelebration && (
        <Confetti
          width={width}
          height={height}
          recycle={false}
          numberOfPieces={500}
          gravity={0.3}
        />
      )}

      {/* Show loading while checking authentication */}
      {isAuthenticating && (
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-4 animate-spin">
              <div className="w-8 h-8 bg-white rounded-full"></div>
            </div>
            <p className="text-gray-600">Verifying authentication...</p>
          </div>
        </div>
      )}

      {/* Main content - only show when authenticated */}
      {!isAuthenticating && (
        <>
          {/* Header */}
      <div className="flex items-center justify-between p-6 bg-white shadow-sm">
        <button
          onClick={handleBack}
          className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          {t.backButton}
        </button>

        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-r from-green-500 to-blue-500 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-sm">AS</span>
          </div>
          <span className="font-semibold text-gray-800">{t.companyName}</span>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="px-6 py-4">
        <div className="max-w-md mx-auto">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-600">
              {t.step} {currentStep} {t.of} 2
            </span>
            <span className="text-sm text-gray-500">
              {Math.round((currentStep / 2) * 100)}%
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-gradient-to-r from-green-500 to-blue-500 h-2 rounded-full transition-all duration-300"
              style={{ width: `${(currentStep / 2) * 100}%` }}
            />
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex items-center justify-center p-6">
        {currentStep === 1 && (
          <div className="max-w-2xl w-full">
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Globe className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-3xl font-bold text-gray-800 mb-2">
                {t.websiteTitle}
              </h2>
              <p className="text-gray-600">
                {t.websiteSubtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
              {websiteLanguages.map((language) => (
                <button
                  key={language.code}
                  onClick={() => handleWebsiteLanguageSelect(language.code)}
                  className={`p-4 rounded-xl border-2 transition-all duration-200 text-left ${
                    selectedWebsiteLanguage === language.code
                      ? 'border-green-500 bg-green-50 shadow-md'
                      : 'border-gray-200 hover:border-gray-300 hover:shadow-sm'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{language.flag}</span>
                    <div className="flex-1">
                      <span className="font-medium text-gray-800">
                        {language.name}
                      </span>
                      {selectedWebsiteLanguage === language.code && (
                        <CheckCircle className="w-5 h-5 text-green-500 ml-auto" />
                      )}
                    </div>
                  </div>
                </button>
              ))}
            </div>

            <div className="text-center">
              <button
                onClick={handleWebsiteLanguageNext}
                disabled={!selectedWebsiteLanguage}
                className="px-8 py-3 bg-gradient-to-r from-green-500 to-blue-500 text-white rounded-xl font-medium disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-lg transition-all duration-200"
              >
                {t.nextButton}
              </button>
            </div>
          </div>
        )}

        {currentStep === 2 && (
          <div className="max-w-2xl w-full">
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Mic className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-3xl font-bold text-gray-800 mb-2">
                {t.voiceTitle}
              </h2>
              <p className="text-gray-600">
                {t.voiceSubtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
              {voiceLanguages.map((language) => (
                <button
                  key={language.code}
                  onClick={() => handleVoiceLanguageSelect(language.code)}
                  className={`p-4 rounded-xl border-2 transition-all duration-200 text-left ${
                    selectedVoiceLanguage === language.code
                      ? 'border-blue-500 bg-blue-50 shadow-md'
                      : 'border-gray-200 hover:border-gray-300 hover:shadow-sm'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{language.flag}</span>
                    <div className="flex-1">
                      <span className="font-medium text-gray-800">
                        {language.name}
                      </span>
                      {selectedVoiceLanguage === language.code && (
                        <CheckCircle className="w-5 h-5 text-blue-500 ml-auto" />
                      )}
                    </div>
                  </div>
                </button>
              ))}
            </div>

            <div className="text-center">
              <button
                onClick={handleVoiceLanguageSave}
                disabled={!selectedVoiceLanguage || isLoading || isVoicePlaying}
                className="px-8 py-3 bg-gradient-to-r from-green-500 to-blue-500 text-white rounded-xl font-medium disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-lg transition-all duration-200"
              >
                {isLoading ? t.saving : isVoicePlaying ? t.voicePlaying : t.completeButton}
              </button>
            </div>
          </div>
        )}

        {currentStep === 3 && (
          <div className="max-w-lg w-full text-center">
            <div className="w-20 h-20 bg-gradient-to-r from-green-500 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-6 animate-bounce">
              <Sparkles className="w-10 h-10 text-white" />
            </div>
            <h2 className="text-4xl font-bold text-gray-800 mb-4">
              {t.congratulations}
            </h2>
            <p className="text-xl text-gray-600 mb-6">
              {t.successMessage}
            </p>
            <p className="text-gray-500">
              {t.redirecting}
            </p>
          </div>
        )}
      </div>
      </>
      )}
    </div>
  );
};

export default LanguageSetup;