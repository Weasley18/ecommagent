import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

// Define a type for the speech recognition result
interface VoiceRecognitionResult {
  transcript: string;
  isFinal: boolean;
}

interface VoiceContextType {
  isListening: boolean;
  transcript: string;
  startListening: () => void;
  stopListening: () => void;
  toggleListening: () => void;
  speak: (text: string) => void;
}

// Create a context for voice recognition
const VoiceContext = createContext<VoiceContextType | undefined>(undefined);

interface VoiceProviderProps {
  children: ReactNode;
}

// Check if the browser supports speech recognition
const browserSupportsSpeechRecognition = () => {
  if (typeof window === 'undefined') return false;
  return 'webkitSpeechRecognition' in window || 
         'SpeechRecognition' in window;
};

export const VoiceProvider: React.FC<VoiceProviderProps> = ({ children }) => {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [recognition, setRecognition] = useState<any>(null);

  // Initialize speech recognition on component mount
  useEffect(() => {
    if (!browserSupportsSpeechRecognition()) {
      console.error('Browser does not support speech recognition.');
      return;
    }

    try {
      // Create the speech recognition object
      const SpeechRecognition = (window.webkitSpeechRecognition || window.SpeechRecognition);
      if (!SpeechRecognition) {
        console.error('Speech recognition not available');
        return;
      }
      
      const recognitionInstance = new SpeechRecognition();

      // Configure recognition
      recognitionInstance.continuous = true;
      recognitionInstance.interimResults = true;
      recognitionInstance.lang = 'en-US';

      // Set up event handlers
      recognitionInstance.onresult = (event: any) => {
        let finalTranscript = '';
        let interimTranscript = '';

        for (let i = event.resultIndex; i < event.results.length; i++) {
          const transcript = event.results[i][0].transcript;
          if (event.results[i].isFinal) {
            finalTranscript += transcript + ' ';
          } else {
            interimTranscript += transcript;
          }
        }

        if (finalTranscript) {
          setTranscript(finalTranscript.trim());
        }
      };

      recognitionInstance.onerror = (event: any) => {
        console.error('Speech recognition error', event.error);
        setIsListening(false);
      };

      recognitionInstance.onend = () => {
        if (isListening) {
          try {
            recognitionInstance.start();
          } catch (error) {
            console.error('Error restarting recognition:', error);
          }
        }
      };

      setRecognition(recognitionInstance);
    } catch (error) {
      console.error('Error initializing speech recognition:', error);
    }

    // Clean up
    return () => {
      if (recognition) {
        try {
          recognition.stop();
        } catch (error) {
          console.error('Error stopping recognition:', error);
        }
      }
    };
  }, []);

  // Update recognition when isListening changes
  useEffect(() => {
    if (recognition) {
      if (isListening) {
        try {
          recognition.start();
        } catch (error) {
          // Recognition might already be started
          console.error('Recognition error:', error);
        }
      } else {
        try {
          recognition.stop();
        } catch (error) {
          console.error('Error stopping recognition:', error);
        }
      }
    }
  }, [isListening, recognition]);

  // Start listening for speech
  const startListening = () => {
    if (!browserSupportsSpeechRecognition()) {
      console.error('Browser does not support speech recognition.');
      return;
    }
    setIsListening(true);
    setTranscript('');
  };

  // Stop listening for speech
  const stopListening = () => {
    setIsListening(false);
  };

  // Toggle listening state
  const toggleListening = () => {
    if (!browserSupportsSpeechRecognition()) {
      console.error('Browser does not support speech recognition.');
      return;
    }
    setIsListening(!isListening);
    if (isListening) {
      setTranscript('');
    }
  };

  // Function to speak text using speech synthesis
  const speak = (text: string) => {
    if ('speechSynthesis' in window) {
      try {
        // Create a new speech synthesis utterance
        const utterance = new SpeechSynthesisUtterance(text);
        
        // Configure the utterance
        utterance.lang = 'en-US';
        utterance.rate = 1;
        utterance.pitch = 1;
        
        // Speak the utterance
        window.speechSynthesis.speak(utterance);
      } catch (error) {
        console.error('Speech synthesis error:', error);
      }
    } else {
      console.error('Browser does not support speech synthesis.');
    }
  };

  return (
    <VoiceContext.Provider
      value={{
        isListening,
        transcript,
        startListening,
        stopListening,
        toggleListening,
        speak
      }}
    >
      {children}
    </VoiceContext.Provider>
  );
};

// Create a custom hook for using the voice context
export const useVoice = (): VoiceContextType => {
  const context = useContext(VoiceContext);
  if (context === undefined) {
    throw new Error('useVoice must be used within a VoiceProvider');
  }
  return context;
};

// Type declarations for Web Speech API
declare global {
  interface Window {
    webkitSpeechRecognition: any;
    SpeechRecognition: any;
  }
}