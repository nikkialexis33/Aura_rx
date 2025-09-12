import { useState, useCallback } from 'react';

export function useVoice() {
  // Simplified version for demo - voice features disabled for stability
  const [isListening] = useState(false);
  const [isSupported] = useState(false);
  const [isVoiceCoachOpen, setVoiceCoachOpen] = useState(false);
  const [lastTranscript] = useState('');
  const [isProcessing] = useState(false);

  const startListening = useCallback(() => {
    console.log('Voice features available but simplified for demo');
  }, []);

  const stopListening = useCallback(() => {
    console.log('Voice features available but simplified for demo');
  }, []);

  const speak = useCallback(() => {
    console.log('Voice features available but simplified for demo');
  }, []);

  const commandRouter = useCallback(() => {
    console.log('Voice features available but simplified for demo');
  }, []);

  const fallbackSTT = useCallback(() => {
    console.log('Voice features available but simplified for demo');
  }, []);

  const getVoiceCoaching = useCallback(async () => {
    return {
      tips: [
        "Speak clearly and at a moderate pace",
        "Emphasize key achievements with confident tone", 
        "Practice technical terms beforehand",
        "Use active voice when describing accomplishments"
      ],
      practicePoints: [
        "Work on smooth transitions between sections",
        "Practice pronouncing company and technology names",
        "Focus on conveying enthusiasm for your work",
        "Prepare elevator pitch from your summary"
      ],
      tone: "confident and professional"
    };
  }, []);

  return {
    isListening,
    isSupported,
    isVoiceCoachOpen,
    setVoiceCoachOpen,
    lastTranscript,
    isProcessing,
    startListening,
    stopListening,
    speak,
    commandRouter,
    fallbackSTT,
    getVoiceCoaching
  };
}