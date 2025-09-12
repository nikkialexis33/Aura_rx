import { useState, useEffect, useCallback, useRef } from 'react';

export function useVoice() {
  const [isListening, setIsListening] = useState(false);
  const [isSupported, setIsSupported] = useState(false);
  const [isVoiceCoachOpen, setVoiceCoachOpen] = useState(false);
  const [lastTranscript, setLastTranscript] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  
  const recognitionRef = useRef(null);
  const synthRef = useRef(null);

  // Initialize speech recognition and synthesis
  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const SpeechSynthesis = window.speechSynthesis;
    
    if (SpeechRecognition && SpeechSynthesis) {
      setIsSupported(true);
      
      // Initialize speech recognition
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = false;
      recognitionRef.current.lang = 'en-US';
      
      // Initialize speech synthesis
      synthRef.current = SpeechSynthesis;
      
      recognitionRef.current.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        setLastTranscript(transcript);
        handleVoiceCommand(transcript);
      };
      
      recognitionRef.current.onend = () => {
        setIsListening(false);
      };
      
      recognitionRef.current.onerror = (event) => {
        console.error('Speech recognition error:', event.error);
        setIsListening(false);
        
        // Fallback to server-side STT if needed
        if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
          console.log('Web Speech API not available, would use fallback');
        }
      };
    }
    
    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.abort();
      }
    };
  }, [handleVoiceCommand]);

  const startListening = useCallback(() => {
    if (recognitionRef.current && !isListening) {
      try {
        recognitionRef.current.start();
        setIsListening(true);
      } catch (error) {
        console.error('Failed to start speech recognition:', error);
      }
    }
  }, [isListening]);

  const stopListening = useCallback(() => {
    if (recognitionRef.current && isListening) {
      recognitionRef.current.stop();
      setIsListening(false);
    }
  }, [isListening]);

  const speak = useCallback((text, options = {}) => {
    if (synthRef.current && text) {
      // Cancel any ongoing speech
      synthRef.current.cancel();
      
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = options.rate || 1;
      utterance.pitch = options.pitch || 1;
      utterance.volume = options.volume || 1;
      
      if (options.voice) {
        const voices = synthRef.current.getVoices();
        const selectedVoice = voices.find(voice => voice.name === options.voice);
        if (selectedVoice) {
          utterance.voice = selectedVoice;
        }
      }
      
      synthRef.current.speak(utterance);
      return utterance;
    }
  }, []);

  const handleVoiceCommand = useCallback(async (transcript) => {
    setIsProcessing(true);
    
    try {
      const response = await fetch('/api/voice/process-command', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          command: transcript,
          context: 'resume-editor'
        }),
      });
      
      const result = await response.json();
      
      if (result.recognized && result.action) {
        // Dispatch custom event for the main app to handle
        window.dispatchEvent(new CustomEvent('voiceCommand', {
          detail: {
            action: result.action,
            params: result.params,
            originalCommand: transcript
          }
        }));
        
        // Provide audio feedback
        speak(`Executing ${result.action.replace('_', ' ')}`);
      } else {
        speak("I didn't understand that command. Try saying 'add bullet point' or 'switch to modern template'.");
      }
    } catch (error) {
      console.error('Voice command processing error:', error);
      speak("Sorry, I couldn't process that command.");
    } finally {
      setIsProcessing(false);
    }
  }, [speak]);

  // Voice commands router
  const commandRouter = useCallback((action, params) => {
    const commands = {
      add_bullet: () => {
        // Add bullet point logic
        console.log('Adding bullet point to', params.section);
      },
      rewrite_content: () => {
        // Rewrite content logic
        console.log('Rewriting content of type', params.type);
      },
      change_template: () => {
        // Change template logic
        console.log('Changing template to', params.template);
      },
      save_resume: () => {
        // Save resume logic
        console.log('Saving resume');
      },
      export_resume: () => {
        // Export resume logic
        console.log('Exporting resume as', params.format);
      },
      get_feedback: () => {
        // Get AI feedback logic
        console.log('Getting AI feedback');
        setVoiceCoachOpen(true);
      }
    };
    
    const command = commands[action];
    if (command) {
      command();
    }
  }, []);

  // Fallback STT for when Web Speech API isn't available
  const fallbackSTT = useCallback(async (audioBlob) => {
    try {
      const formData = new FormData();
      formData.append('audio', audioBlob, 'recording.wav');
      
      const response = await fetch('/api/voice/stt-fallback', {
        method: 'POST',
        body: formData,
      });
      
      const result = await response.json();
      
      if (result.transcription) {
        setLastTranscript(result.transcription);
        handleVoiceCommand(result.transcription);
      }
    } catch (error) {
      console.error('Fallback STT error:', error);
    }
  }, [handleVoiceCommand]);

  const getVoiceCoaching = useCallback(async (content, type = 'general') => {
    try {
      const response = await fetch('/api/voice/coaching', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ content, type }),
      });
      
      return await response.json();
    } catch (error) {
      console.error('Voice coaching error:', error);
      return null;
    }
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