import React, { useState, useRef, useEffect } from 'react';
import { Send, Mic, Plus, Volume2, VolumeX, Phone, Sparkles } from 'lucide-react';
import { getUserName, getPersonalizedGreeting } from '../../../../utils/userStorage';

// Import translation utility
import { useTranslations } from '../../../../utils/translations';

const Jini = ({ userName: propUserName }) => {
  // Get translations based on user's language preference
  const t = useTranslations();

  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isVoiceOutputEnabled, setIsVoiceOutputEnabled] = useState(true);
  const [isVoiceToVoiceMode, setIsVoiceToVoiceMode] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [selectedVoice, setSelectedVoice] = useState(null);
  const [hasGreeted, setHasGreeted] = useState(false);
  const [userName, setUserName] = useState('Farmer');
  const [conversationStarted, setConversationStarted] = useState(false);
  const [userLanguage, setUserLanguage] = useState('en');
  const [voiceLanguage, setVoiceLanguage] = useState('en-US');
  const [currentAudio, setCurrentAudio] = useState(null);
  const [silenceTimer, setSilenceTimer] = useState(null);
  const [isPreparingToListen, setIsPreparingToListen] = useState(false);
  
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);
  const recognitionRef = useRef(null);
  const messagesContainerRef = useRef(null);
  const audioRef = useRef(null);

  // Fixed voice settings - customize these values as needed
  const VOICE_SETTINGS = {
    rate: 0.85,        // Speed of speech (0.1 to 10, default: 1)
    pitch: 1.1,        // Voice pitch (0 to 2, default: 1)
    volume: 0.8,       // Volume level (0 to 1, default: 1)
    preferredVoice: 'female', // 'male', 'female', or specific voice name
    language: 'en-US'  // Language code
  };

  // Get user name from session storage or props
  useEffect(() => {
    const initializeUserName = () => {
      // Priority: prop > storage
      if (propUserName) {
        setUserName(propUserName);
      } else {
        const storedName = getUserName();
        setUserName(storedName);
      }
    };

    const initializeLanguagePreferences = () => {
      // Get language preferences from session storage
      const websiteLanguage = sessionStorage.getItem('websiteLanguage') || 'en';
      const storedVoiceLanguage = sessionStorage.getItem('voiceLanguage') || 'en-US';
      
      setUserLanguage(websiteLanguage);
      setVoiceLanguage(storedVoiceLanguage);
      
      console.log('Language preferences loaded:', {
        website: websiteLanguage,
        voice: storedVoiceLanguage
      });
    };

    initializeUserName();
    initializeLanguagePreferences();
    
    // Listen for storage changes and custom events
    const handleStorageChange = (e) => {
      if (e.key === 'username' || e.key === 'userName' || e.key === 'user_name' || 
          e.key === 'currentUserName' || e.key === 'user' || e.key === 'currentUser' ||
          e.key === 'userId' || e.key === 'role' || e.key === 'applicationId') {
        if (!propUserName) { // Only update from storage if no prop provided
          const newName = getUserName();
          setUserName(newName);
        }
      }
      
      // Listen for language preference changes
      if (e.key === 'websiteLanguage') {
        setUserLanguage(e.newValue || 'en');
      }
      if (e.key === 'voiceLanguage') {
        setVoiceLanguage(e.newValue || 'en-US');
      }
    };
    
    const handleUserNameChange = (e) => {
      if (!propUserName && e.detail?.userName) {
        setUserName(e.detail.userName);
      }
    };
    
    window.addEventListener('storage', handleStorageChange);
    window.addEventListener('userNameChanged', handleUserNameChange);
    
    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('userNameChanged', handleUserNameChange);
    };
  }, [propUserName]);

  // Load and set the preferred voice based on user's language preference
  useEffect(() => {
    const loadVoices = () => {
      const voices = speechSynthesis.getVoices();
      
      if (voices.length > 0) {
        let selectedVoice = null;
        
        // Try to find a voice for the user's preferred language
        const userLangCode = voiceLanguage.split('-')[0]; // Extract 'hi', 'te', 'en' from 'hi-IN', etc.
        
        console.log('Loading voices for language:', voiceLanguage, 'Base code:', userLangCode);
        
        // First, try to find a voice that matches the user's language exactly
        selectedVoice = voices.find(voice => 
          voice.lang.toLowerCase().includes(voiceLanguage.toLowerCase())
        );
        
        // If exact match not found, try broader language match
        if (!selectedVoice) {
          selectedVoice = voices.find(voice => 
            voice.lang.toLowerCase().includes(userLangCode.toLowerCase())
          );
        }
        
        // For English, apply preference settings
        if (!selectedVoice && userLangCode === 'en') {
          const englishVoices = voices.filter(voice => voice.lang.startsWith('en'));
          
          if (VOICE_SETTINGS.preferredVoice === 'female') {
            selectedVoice = englishVoices.find(voice => 
              voice.name.toLowerCase().includes('female') || 
              voice.name.toLowerCase().includes('woman') ||
              voice.name.toLowerCase().includes('zira') ||
              voice.name.toLowerCase().includes('hazel')
            );
          } else if (VOICE_SETTINGS.preferredVoice === 'male') {
            selectedVoice = englishVoices.find(voice => 
              voice.name.toLowerCase().includes('male') || 
              voice.name.toLowerCase().includes('man') ||
              voice.name.toLowerCase().includes('david') ||
              voice.name.toLowerCase().includes('mark')
            );
          }
          
          // Fallback to any English voice
          if (!selectedVoice) {
            selectedVoice = englishVoices[0];
          }
        }
        
        // Final fallback to any voice
        if (!selectedVoice && voices.length > 0) {
          selectedVoice = voices[0];
        }
        
        setSelectedVoice(selectedVoice);
        
        console.log('Voice selection:', {
          userLanguage: voiceLanguage,
          selectedVoice: selectedVoice ? {
            name: selectedVoice.name,
            lang: selectedVoice.lang,
            localService: selectedVoice.localService
          } : null,
          availableLanguages: [...new Set(voices.map(v => v.lang))].sort()
        });
      }
    };

    loadVoices();
    // Some browsers load voices asynchronously
    speechSynthesis.onvoiceschanged = loadVoices;
    
    return () => {
      speechSynthesis.onvoiceschanged = null;
    };
  }, [voiceLanguage]); // Re-run when user's voice language changes

  const scrollToBottom = () => {
    if (messagesContainerRef.current) {
      messagesContainerRef.current.scrollTop = messagesContainerRef.current.scrollHeight;
    }
  };

  const speakText = (text, audioUrl = null, usesSarvamTTS = false) => {
    if (isVoiceOutputEnabled) {
      // Stop any ongoing audio/speech first
      stopCurrentAudio();
      
      // If we have Sarvam AI audio URL, use that instead of browser TTS
      if (audioUrl && usesSarvamTTS) {
        try {
          console.log('🔊 Using Sarvam AI TTS for regional language audio');
          console.log('Audio URL length:', audioUrl.length);
          
          // Create audio element and play Sarvam AI generated audio
          const audio = new Audio(audioUrl);
          setCurrentAudio(audio);
          audioRef.current = audio;
          
          // Enhanced audio event handlers
          audio.onloadstart = () => console.log('📥 Loading Sarvam AI audio...');
          audio.oncanplay = () => console.log('▶️ Sarvam AI audio ready to play');
          audio.onplay = () => {
            console.log('🎵 Playing Sarvam AI audio');
            // Start listening for user interruption in voice-to-voice mode
            if (isVoiceToVoiceMode) {
              setupInterruptionDetection();
            }
          };
          audio.onended = () => {
            console.log('✅ Sarvam AI audio finished');
            setCurrentAudio(null);
            audioRef.current = null;
            // Auto-start listening after response in voice-to-voice mode
            if (isVoiceToVoiceMode && !isLoading) {
              console.log('🔄 Auto-restarting voice listening after Sarvam TTS...');
              setIsPreparingToListen(true);
              setTimeout(() => {
                if (isVoiceToVoiceMode && !isListening && !isLoading) {
                  setIsPreparingToListen(false);
                  startListening();
                }
              }, 800); // Slightly longer delay for better UX
            }
          };
          audio.onpause = () => console.log('⏸️ Sarvam AI audio paused');
          
          audio.onerror = (e) => {
            console.error('❌ Sarvam AI audio error:', e);
            console.log('🔄 Falling back to browser TTS');
            setCurrentAudio(null);
            audioRef.current = null;
            // Fallback to browser TTS with regional language support
            speakWithBrowserTTS(text);
          };
          
          // Set volume and play
          audio.volume = 0.8;
          audio.play().catch(error => {
            console.error('❌ Failed to play Sarvam AI audio:', error);
            console.log('🔄 Falling back to browser TTS');
            setCurrentAudio(null);
            audioRef.current = null;
            // Fallback to browser TTS
            speakWithBrowserTTS(text);
          });
          
          return;
        } catch (error) {
          console.error('❌ Error with Sarvam AI audio setup:', error);
          console.log('🔄 Falling back to browser TTS');
          setCurrentAudio(null);
          audioRef.current = null;
          // Fallback to browser TTS
        }
      }
      
      // Use browser TTS as fallback or default
      console.log('🔊 Using browser TTS (fallback or default)');
      speakWithBrowserTTS(text);
    }
  };

  const stopCurrentAudio = () => {
    // Stop Sarvam AI audio
    if (currentAudio) {
      currentAudio.pause();
      currentAudio.currentTime = 0;
      setCurrentAudio(null);
    }
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      audioRef.current = null;
    }
    
    // Stop browser TTS
    if ('speechSynthesis' in window) {
      speechSynthesis.cancel();
    }
  };

  const setupInterruptionDetection = () => {
    if (!isVoiceToVoiceMode) return;
    
    // Create a temporary recognition instance for interruption detection
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      const interruptionRecognition = new SpeechRecognition();
      
      interruptionRecognition.continuous = true;
      interruptionRecognition.interimResults = true;
      interruptionRecognition.lang = voiceLanguage || 'en-US';
      
      interruptionRecognition.onresult = (event) => {
        // If user starts speaking while bot is talking, interrupt
        for (let i = event.resultIndex; i < event.results.length; ++i) {
          if (event.results[i][0].transcript.trim()) {
            console.log('🛑 User interruption detected, stopping audio...');
            stopCurrentAudio();
            interruptionRecognition.stop();
            
            // Start normal listening
            setTimeout(() => {
              startListening();
            }, 100);
            break;
          }
        }
      };
      
      interruptionRecognition.onerror = (event) => {
        console.log('Interruption detection error:', event.error);
        interruptionRecognition.stop();
      };
      
      // Start interruption detection
      try {
        interruptionRecognition.start();
        
        // Stop interruption detection when audio ends
        const cleanup = () => {
          if (interruptionRecognition) {
            interruptionRecognition.stop();
          }
        };
        
        if (audioRef.current) {
          audioRef.current.addEventListener('ended', cleanup);
          audioRef.current.addEventListener('pause', cleanup);
        }
        
        // Also cleanup after a timeout
        setTimeout(cleanup, 30000); // 30 second max
        
      } catch (error) {
        console.log('Could not start interruption detection:', error);
      }
    }
  };
  
  const speakWithBrowserTTS = (text) => {
    if ('speechSynthesis' in window) {
      // Cancel any ongoing speech
      speechSynthesis.cancel();
      
      const utterance = new SpeechSynthesisUtterance(text);
      
      // Apply voice settings with user's language preference
      if (selectedVoice) {
        utterance.voice = selectedVoice;
        console.log('🎤 Using selected voice:', selectedVoice.name, selectedVoice.lang);
      }
      
      // Apply fixed voice settings
      utterance.rate = VOICE_SETTINGS.rate;
      utterance.pitch = VOICE_SETTINGS.pitch;
      utterance.volume = VOICE_SETTINGS.volume;
      utterance.lang = voiceLanguage || VOICE_SETTINGS.language;
      
      console.log('🔊 Browser TTS settings:', {
        language: utterance.lang,
        voice: utterance.voice?.name || 'default',
        rate: utterance.rate,
        pitch: utterance.pitch,
        textLength: text.length
      });
      
      utterance.onstart = () => {
        console.log('▶️ Browser TTS: Jini is speaking...');
        // Start listening for user interruption in voice-to-voice mode
        if (isVoiceToVoiceMode) {
          setupInterruptionDetection();
        }
      };
      
      utterance.onend = () => {
        console.log('✅ Browser TTS: Jini finished speaking');
        // Auto-start listening after response in voice-to-voice mode
        if (isVoiceToVoiceMode && !isLoading) {
          console.log('🔄 Auto-restarting voice listening after Browser TTS...');
          setIsPreparingToListen(true);
          setTimeout(() => {
            if (isVoiceToVoiceMode && !isListening && !isLoading) {
              setIsPreparingToListen(false);
              startListening();
            }
          }, 800); // Slightly longer delay for better UX
        }
      };
      
      utterance.onerror = (event) => {
        console.error('❌ Browser TTS error:', event.error);
      };
      
      // Speak the text
      speechSynthesis.speak(utterance);
    }
  };

  const toggleVoiceOutput = () => {
    const newVoiceState = !isVoiceOutputEnabled;
    setIsVoiceOutputEnabled(newVoiceState);
    
    // If turning off voice output, stop any ongoing speech immediately
    if (!newVoiceState) {
      speechSynthesis.cancel(); // Stop any ongoing speech
    }
  };

  const toggleVoiceToVoice = () => {
    setIsVoiceToVoiceMode(!isVoiceToVoiceMode);
    if (!isVoiceToVoiceMode) {
      setIsVoiceOutputEnabled(true); // Enable voice output for voice-to-voice mode
      setupSpeechRecognition();
    } else {
      stopListening();
    }
  };

  const setupSpeechRecognition = () => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      recognitionRef.current = new SpeechRecognition();
      
      recognitionRef.current.continuous = true;  // Keep listening
      recognitionRef.current.interimResults = true; // Get interim results
      
      // Set language based on user's voice language preference
      recognitionRef.current.lang = voiceLanguage || 'en-US';
      
      console.log('Speech recognition language set to:', recognitionRef.current.lang);

      recognitionRef.current.onresult = (event) => {
        let finalTranscript = '';
        let interimTranscript = '';
        
        // Process all results
        for (let i = event.resultIndex; i < event.results.length; ++i) {
          if (event.results[i].isFinal) {
            finalTranscript += event.results[i][0].transcript;
          } else {
            interimTranscript += event.results[i][0].transcript;
          }
        }
        
        // Update input with interim results for real-time feedback
        if (interimTranscript) {
          setInputValue(finalTranscript + interimTranscript);
        }
        
        // If we have final transcript, handle it
        if (finalTranscript.trim()) {
          const currentTranscript = finalTranscript.trim();
          setInputValue(currentTranscript);
          
          // Reset silence timer since user spoke
          if (silenceTimer) {
            clearTimeout(silenceTimer);
            setSilenceTimer(null);
          }
          
          // Set new silence timer for 2 seconds
          const newTimer = setTimeout(() => {
            console.log('👂 2 seconds of silence detected, stopping listening...');
            stopListening();
            
            // Auto-send in voice-to-voice mode if we have content
            if (isVoiceToVoiceMode && currentTranscript) {
              console.log('🚀 Auto-submitting voice input:', currentTranscript);
              setTimeout(() => {
                // Create a synthetic event to trigger handleSend
                if (currentTranscript && !isLoading) {
                  handleSend();
                }
              }, 300); // Small delay to ensure UI updates
            }
          }, 2000); // 2 second silence timeout
          
          setSilenceTimer(newTimer);
        }
        
        console.log('Speech recognition result:', finalTranscript, 'in language:', recognitionRef.current.lang);
      };

      recognitionRef.current.onerror = (event) => {
        console.error('Speech recognition error:', event.error);
        setIsListening(false);
        if (silenceTimer) {
          clearTimeout(silenceTimer);
          setSilenceTimer(null);
        }
      };

      recognitionRef.current.onend = () => {
        console.log('Speech recognition ended');
        setIsListening(false);
        if (silenceTimer) {
          clearTimeout(silenceTimer);
          setSilenceTimer(null);
        }
        
        // Auto-submit if in voice-to-voice mode and we have input
        if (isVoiceToVoiceMode && inputValue.trim() && !isLoading) {
          console.log('🚀 Auto-submitting on speech end:', inputValue.trim());
          setTimeout(() => {
            handleSend();
          }, 500);
        }
      };
    }
  };

  const startListening = () => {
    if (recognitionRef.current) {
      setIsListening(true);
      recognitionRef.current.start();
    }
  };

  const stopListening = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
      setIsListening(false);
    }
  };

  useEffect(() => {
    // Small delay to ensure DOM is updated before scrolling
    const timer = setTimeout(() => {
      scrollToBottom();
    }, 100);
    
    return () => clearTimeout(timer);
  }, [messages]);

  // Initialize speech recognition on component mount and when language changes
  useEffect(() => {
    setupSpeechRecognition();
    
    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.abort();
      }
      speechSynthesis.cancel();
    };
  }, [voiceLanguage]); // Re-setup when voice language changes

  // Function to start the conversation when user clicks the button
  const startConversation = async () => {
    setConversationStarted(true);
    
    try {
      // Get Flask API URL from environment variables
      const apiUrl = import.meta.env.VITE_API_FLASK || 'http://localhost:5000';
      
      console.log('Requesting greeting with language:', userLanguage);
      
      // Get personalized greeting in user's preferred language
      const response = await fetch(`${apiUrl}/chat/greeting`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          userName: userName,
          userLanguage: userLanguage
        })
      });

      if (response.ok) {
        const data = await response.json();
        
        // Add the personalized greeting message
        const timer = setTimeout(() => {
          const greetingMessage = {
            id: Date.now(),
            type: 'ai',
            content: data.greeting,
            timestamp: new Date()
          };
          
          setMessages([greetingMessage]);
          setHasGreeted(true);
          
          // Speak the greeting with Sarvam AI audio if available
          speakText(data.greeting, data.audioUrl, data.usesSarvamTTS);
          
          console.log('Greeting delivered in language:', data.language, 'Translation used:', data.translationUsed, 'Sarvam TTS:', data.usesSarvamTTS);
        }, 500);
        
        return () => clearTimeout(timer);
      } else {
        throw new Error('Failed to get greeting');
      }
    } catch (error) {
      console.error('Error getting personalized greeting:', error);
      
      // Fallback to default greeting
      const timer = setTimeout(() => {
        const personalizedGreeting = getPersonalizedGreeting();
        const fallbackGreeting = personalizedGreeting + " I'm here to help you with all your agricultural needs. How can I assist you today?";
        
        const greetingMessage = {
          id: Date.now(),
          type: 'ai',
          content: fallbackGreeting,
          timestamp: new Date()
        };
        
        setMessages([greetingMessage]);
        setHasGreeted(true);
        speakText(fallbackGreeting);
      }, 500);
    }
  };

  const handleSend = async () => {
    if (!inputValue.trim()) return;

    const userMessage = {
      id: Date.now(),
      type: 'user',
      content: inputValue,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    const currentInput = inputValue;
    setInputValue('');
    setIsLoading(true);

    try {
      // Get Flask API URL from environment variables
      const apiUrl = import.meta.env.VITE_API_FLASK || 'http://localhost:5000';
      
      const response = await fetch(`${apiUrl}/chat`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: currentInput,
          userName: userName,
          userLanguage: userLanguage,
          voiceLanguage: voiceLanguage
        })
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      
      const aiMessage = {
        id: Date.now() + 1,
        type: 'ai',
        content: data.response || 'Sorry, I could not process your request.',
        timestamp: new Date()
      };
      
      setMessages(prev => [...prev, aiMessage]);
      
      // Speak the AI response with Sarvam AI audio if available
      speakText(aiMessage.content, data.audioUrl, data.usesSarvamTTS);
      
      console.log('Response delivered:', {
        language: data.responseLanguage,
        translation: data.translationUsed,
        sarvamTTS: data.usesSarvamTTS
      });
      
    } catch (error) {
      console.error('Error calling Flask API:', error);
      
      const errorMessage = {
        id: Date.now() + 1,
        type: 'ai',
        content: `Sorry ${userName}, I'm having trouble connecting to my servers right now. Please try again later.`,
        timestamp: new Date()
      };
      
      setMessages(prev => [...prev, errorMessage]);
      speakText(errorMessage.content);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const quickActions = [
    { icon: "🌱", text: t.cropManagement, action: t.tellMeAboutCrop },
    { icon: "🦠", text: t.diseaseDetection, action: t.howDetectDiseases },
    { icon: "🌦️", text: t.weatherInsights, action: t.weatherForecast },
    { icon: "💡", text: t.farmingTips, action: t.giveFarmingTips }
  ];

  const handleQuickAction = (action) => {
    // Start conversation if not started yet
    if (!conversationStarted) {
      startConversation();
    }
    
    setInputValue(action);
    inputRef.current?.focus();
  };

  return (
    <div className="h-screen bg-white flex flex-col max-h-screen">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-gray-200 flex-shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-gradient-to-r from-green-500 to-blue-500 rounded-full flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-semibold text-gray-800">Jini</h1>
            {isVoiceToVoiceMode && (
              <span className="text-xs text-green-600 font-medium">Voice Mode Active</span>
            )}
          </div>
        </div>
        <div className="flex items-center gap-2">
          {/* Voice Output Toggle */}
          <button 
            onClick={toggleVoiceOutput}
            className={`p-2 rounded-lg transition-colors ${
              isVoiceOutputEnabled 
                ? 'bg-green-100 text-green-600 hover:bg-green-200' 
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
            title={isVoiceOutputEnabled ? 'Voice output enabled' : 'Voice output disabled'}
          >
            {isVoiceOutputEnabled ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
          </button>
          
          {/* Voice to Voice Toggle */}
          <button 
            onClick={toggleVoiceToVoice}
            className={`p-2 rounded-lg transition-colors ${
              isVoiceToVoiceMode 
                ? 'bg-blue-100 text-blue-600 hover:bg-blue-200' 
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
            title={isVoiceToVoiceMode ? 'Voice-to-voice mode active' : 'Enable voice-to-voice mode'}
          >
            <Phone className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Messages Area */}
      <div 
        ref={messagesContainerRef}
        className="flex-1 overflow-y-auto p-4 space-y-4 min-h-0"
        style={{ scrollBehavior: 'smooth' }}
      >
        {!conversationStarted ? (
          // Show start conversation screen
          <div className="flex flex-col items-center justify-center h-full text-center">
            <div className="w-20 h-20 bg-gradient-to-r from-green-500 to-blue-500 rounded-full flex items-center justify-center mb-6">
              <Sparkles className="w-10 h-10 text-white" />
            </div>
            <h2 className="text-3xl font-semibold text-gray-800 mb-3">Welcome, {userName}!</h2>
            <p className="text-gray-600 mb-8 max-w-lg text-lg">
              I'm Jini, your intelligent farming friend. I'm here to help you with crop management, 
              disease detection, weather insights, and much more.
            </p>
            
            {/* Start Conversation Button */}
            <button
              onClick={startConversation}
              className="px-8 py-4 bg-gradient-to-r from-green-500 to-blue-500 text-white rounded-xl hover:from-green-600 hover:to-blue-600 transition-all duration-200 transform hover:scale-105 shadow-lg font-medium text-lg flex items-center gap-3"
            >
              <Sparkles className="w-6 h-6" />
              {t.startConversation}
            </button>
            
            <p className="text-gray-500 mt-4 text-sm">
              Click to begin your personalized farming assistance
            </p>
          </div>
        ) : messages.length === 0 ? (
          // Show loading state after conversation started but before first message
          <div className="flex flex-col items-center justify-center h-full text-center">
            <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-blue-500 rounded-full flex items-center justify-center mb-4 animate-pulse">
              <Sparkles className="w-8 h-8 text-white" />
            </div>
            <p className="text-gray-600">Starting conversation...</p>
          </div>
        ) : (
          <>
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                    message.type === 'user'
                      ? 'bg-blue-500 text-white'
                      : 'bg-gray-100 text-gray-800'
                  }`}
                >
                  {message.type === 'ai' && (
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-6 h-6 bg-gradient-to-r from-green-500 to-blue-500 rounded-full flex items-center justify-center">
                        <Sparkles className="w-3 h-3 text-white" />
                      </div>
                      <span className="text-sm font-medium text-gray-600">Jini</span>
                    </div>
                  )}
                  <p className="whitespace-pre-wrap">{message.content}</p>
                  <div className={`text-xs mt-2 ${
                    message.type === 'user' ? 'text-blue-100' : 'text-gray-500'
                  }`}>
                    {message.timestamp.toLocaleTimeString()}
                  </div>
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-gray-100 rounded-2xl px-4 py-3">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-6 h-6 bg-gradient-to-r from-green-500 to-blue-500 rounded-full flex items-center justify-center">
                      <Sparkles className="w-3 h-3 text-white" />
                    </div>
                    <span className="text-sm font-medium text-gray-600">Jini</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </>
        )}
      </div>

      {/* Input Area */}
      <div className="border-t border-gray-200 p-4 flex-shrink-0">
        {!conversationStarted ? (
          // Show disabled state when conversation hasn't started
          <div className="text-center text-gray-500">
            <p className="text-sm">Click "Start Conversation" above to begin chatting with Jini</p>
          </div>
        ) : (
          <>
            {isVoiceToVoiceMode ? (
              // Voice-to-Voice Mode: Only show voice controls, hide text input and buttons
              <div className="text-center">
                <button
                  onClick={isListening ? stopListening : startListening}
                  className={`px-8 py-4 rounded-full font-medium transition-all text-lg ${
                    isListening 
                      ? 'bg-red-500 text-white animate-pulse shadow-lg' 
                      : isLoading
                      ? 'bg-gray-400 text-white cursor-not-allowed shadow-md'
                      : isPreparingToListen
                      ? 'bg-blue-500 text-white animate-pulse cursor-not-allowed shadow-md'
                      : 'bg-green-500 text-white hover:bg-green-600 shadow-md'
                  }`}
                  disabled={isLoading || isPreparingToListen}
                >
                  <div className="flex items-center gap-3">
                    <Mic className="w-6 h-6" />
                    {isLoading 
                      ? 'Processing your response...' 
                      : isPreparingToListen
                      ? 'Preparing to listen...'
                      : isListening 
                      ? 'Listening... (Speak now)' 
                      : 'Tap to Speak'
                    }
                  </div>
                </button>
                
                {/* Show transcribed text in voice mode */}
                {inputValue && (
                  <div className="mt-4 p-3 bg-gray-50 rounded-lg border">
                    <p className="text-sm text-gray-600 mb-1">
                      {isLoading ? '🚀 Auto-submitting your voice input...' : 'Your voice input:'}
                    </p>
                    <p className="text-gray-800">{inputValue}</p>
                    {isLoading && (
                      <div className="mt-2 flex items-center gap-2 text-blue-600">
                        <div className="w-3 h-3 bg-blue-600 rounded-full animate-bounce"></div>
                        <span className="text-xs">Processing and sending automatically...</span>
                      </div>
                    )}
                  </div>
                )}
                
                {/* Voice mode instructions */}
                <div className="mt-4 text-center">
                  <p className="text-xs text-gray-500">
                    🎤 Voice-to-Voice Mode Active • Speak naturally • Auto-submits after speaking
                  </p>
                  <button 
                    onClick={toggleVoiceToVoice}
                    className="mt-2 text-xs text-blue-600 hover:text-blue-700 underline"
                  >
                    Switch to Text Mode
                  </button>
                </div>
              </div>
            ) : (
              // Normal Text Mode: Show full input interface
              <div className="flex items-center gap-3">
                <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                  <Plus className="w-5 h-5 text-gray-600" />
                </button>
                
                <div className="flex-1 relative">
                  <textarea
                    ref={inputRef}
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder={`${t.hello} ${userName}, ${t.typeMessage}`}
                    className="w-full p-3 pr-16 border border-gray-300 rounded-xl resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    rows="1"
                    style={{ minHeight: '48px', maxHeight: '120px' }}
                  />
                  <div className="absolute right-2 top-1/2 transform -translate-y-1/2 flex items-center gap-2">
                    <button 
                      onClick={isListening ? stopListening : startListening}
                      className={`p-1 rounded-lg transition-colors ${
                        isListening 
                          ? 'bg-red-100 text-red-600 animate-pulse' 
                          : 'hover:bg-gray-100 text-gray-600'
                      }`}
                      title="Voice input"
                    >
                      <Mic className="w-4 h-4" />
                    </button>
                    <button
                      onClick={handleSend}
                      disabled={!inputValue.trim() || isLoading}
                      className="p-1 bg-blue-500 hover:bg-blue-600 disabled:bg-gray-300 rounded-lg transition-colors"
                    >
                      <Send className="w-4 h-4 text-white" />
                    </button>
                  </div>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default Jini;