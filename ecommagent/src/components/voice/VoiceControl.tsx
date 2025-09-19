import React, { useEffect, useState } from 'react';
import { useVoice } from '../../contexts/VoiceContext';
import { Mic, MicOff } from 'lucide-react';

interface VoiceControlProps {
  className?: string;
}

const VoiceControl: React.FC<VoiceControlProps> = ({ className }) => {
  const { isListening, transcript, toggleListening } = useVoice();
  const [showTranscript, setShowTranscript] = useState(false);
  
  // Show transcript when there is new content and hide after a few seconds
  useEffect(() => {
    if (transcript) {
      setShowTranscript(true);
      
      // Hide the transcript after 5 seconds
      const timer = setTimeout(() => {
        setShowTranscript(false);
      }, 5000);
      
      return () => clearTimeout(timer);
    }
  }, [transcript]);
  
  return (
    <div className={`fixed bottom-6 right-6 flex flex-col items-end ${className}`}>
      {/* Transcript popup */}
      {showTranscript && transcript && (
        <div className="bg-white text-black p-4 rounded-lg shadow-lg mb-4 max-w-md">
          <p className="text-sm font-medium">{transcript}</p>
        </div>
      )}
      
      {/* Microphone button */}
      <button
        onClick={toggleListening}
        className={`flex items-center justify-center w-16 h-16 rounded-full shadow-xl ${
          isListening 
            ? 'bg-red-600' 
            : 'bg-indigo-600 hover:bg-indigo-700'
        }`}
        aria-label={isListening ? 'Stop listening' : 'Start listening'}
      >
        {isListening ? (
          <Mic className="h-6 w-6 text-white" />
        ) : (
          <MicOff className="h-6 w-6 text-white" />
        )}
      </button>
      
      {/* Show Nova label */}
      <div className="fixed bottom-6 left-6 bg-white px-4 py-2 rounded-full shadow-lg">
        <span className="text-indigo-600 font-semibold">Nova</span>
        <span className="text-gray-600"> - Voice Assistant</span>
      </div>
    </div>
  );
};

export default VoiceControl;