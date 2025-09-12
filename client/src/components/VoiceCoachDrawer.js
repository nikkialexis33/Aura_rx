import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { useVoice } from '../hooks/useVoice';

const DrawerOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  z-index: 1000;
  opacity: ${props => props.isOpen ? 1 : 0};
  visibility: ${props => props.isOpen ? 'visible' : 'hidden'};
  transition: opacity 0.3s, visibility 0.3s;
`;

const DrawerContainer = styled.div`
  position: fixed;
  right: 0;
  top: 0;
  bottom: 0;
  width: 400px;
  background: white;
  box-shadow: -4px 0 20px rgba(0, 0, 0, 0.1);
  transform: translateX(${props => props.isOpen ? '0' : '100%'});
  transition: transform 0.3s ease-in-out;
  z-index: 1001;
  display: flex;
  flex-direction: column;
  
  @media (max-width: 768px) {
    width: 100%;
  }
`;

const DrawerHeader = styled.div`
  padding: 1.5rem;
  border-bottom: 1px solid #e2e8f0;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
`;

const DrawerTitle = styled.h2`
  margin: 0 0 0.5rem 0;
  font-size: 1.5rem;
  font-weight: 600;
`;

const DrawerSubtitle = styled.p`
  margin: 0;
  opacity: 0.9;
  font-size: 0.875rem;
`;

const CloseButton = styled.button`
  position: absolute;
  top: 1rem;
  right: 1rem;
  background: none;
  border: none;
  color: white;
  font-size: 1.5rem;
  cursor: pointer;
  width: 2rem;
  height: 2rem;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 4px;
  
  &:hover {
    background: rgba(255, 255, 255, 0.1);
  }
  
  &:focus-visible {
    outline: 2px solid white;
    outline-offset: 2px;
  }
`;

const DrawerContent = styled.div`
  flex: 1;
  padding: 1.5rem;
  overflow-y: auto;
`;

const VoiceControls = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-bottom: 2rem;
`;

const VoiceButton = styled.button`
  background: ${props => props.isListening ? '#dc2626' : '#10b981'};
  color: white;
  border: none;
  padding: 1rem;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  
  &:hover {
    background: ${props => props.isListening ? '#b91c1c' : '#059669'};
  }
  
  &:disabled {
    background: #9ca3af;
    cursor: not-allowed;
  }
  
  &:focus-visible {
    outline: 2px solid #3b82f6;
    outline-offset: 2px;
  }
`;

const StatusIndicator = styled.div`
  padding: 0.75rem;
  background: ${props => props.type === 'success' ? '#dcfce7' : props.type === 'error' ? '#fef2f2' : '#f3f4f6'};
  color: ${props => props.type === 'success' ? '#166534' : props.type === 'error' ? '#dc2626' : '#374151'};
  border-radius: 6px;
  font-size: 0.875rem;
  border-left: 4px solid ${props => props.type === 'success' ? '#10b981' : props.type === 'error' ? '#dc2626' : '#6b7280'};
`;

const CoachingSection = styled.div`
  margin-bottom: 1.5rem;
`;

const SectionTitle = styled.h3`
  font-size: 1.125rem;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 0.75rem 0;
`;

const TipsList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
`;

const TipItem = styled.li`
  padding: 0.75rem;
  background: #f9fafb;
  border: 1px solid #e5e7eb;
  border-radius: 6px;
  margin-bottom: 0.5rem;
  font-size: 0.875rem;
  line-height: 1.5;
  
  &:before {
    content: "💡";
    margin-right: 0.5rem;
  }
`;

const TranscriptBox = styled.div`
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 6px;
  padding: 1rem;
  min-height: 80px;
  margin-bottom: 1rem;
  font-family: monospace;
  font-size: 0.875rem;
  color: #4a5568;
`;

const CommandsList = styled.div`
  background: #fefefe;
  border: 1px solid #e2e8f0;
  border-radius: 6px;
  padding: 1rem;
`;

const CommandItem = styled.div`
  padding: 0.5rem 0;
  border-bottom: 1px solid #f1f5f9;
  
  &:last-child {
    border-bottom: none;
  }
`;

const CommandText = styled.code`
  background: #f1f5f9;
  color: #667eea;
  padding: 0.25rem 0.5rem;
  border-radius: 4px;
  font-size: 0.75rem;
`;

const CommandDescription = styled.div`
  font-size: 0.75rem;
  color: #6b7280;
  margin-top: 0.25rem;
`;

const voiceCommands = [
  { command: "Add bullet point", description: "Adds a new bullet point to the current section" },
  { command: "Rewrite this", description: "Rewrites the selected content with AI" },
  { command: "Switch to modern template", description: "Changes to the modern template" },
  { command: "Get feedback", description: "Shows AI feedback for your resume" },
  { command: "Save resume", description: "Saves your current progress" },
  { command: "Export PDF", description: "Downloads your resume as PDF" }
];

function VoiceCoachDrawer({ isOpen, onClose, isListening }) {
  const [coachingData, setCoachingData] = useState(null);
  const [status, setStatus] = useState('');
  const [statusType, setStatusType] = useState('info');
  const { 
    startListening, 
    stopListening, 
    lastTranscript, 
    speak, 
    isSupported,
    getVoiceCoaching
  } = useVoice();

  useEffect(() => {
    if (isOpen && !coachingData) {
      loadCoachingData();
    }
  }, [isOpen, coachingData, loadCoachingData]);

  useEffect(() => {
    if (lastTranscript) {
      setStatus(`Last command: "${lastTranscript}"`);
      setStatusType('success');
    }
  }, [lastTranscript]);

  const loadCoachingData = async () => {
    try {
      const data = await getVoiceCoaching(
        "Professional software engineer with experience in full-stack development",
        "resume-presentation"
      );
      setCoachingData(data);
    } catch (error) {
      console.error('Failed to load coaching data:', error);
      setCoachingData({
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
      });
    }
  };

  const handleVoiceToggle = () => {
    if (isListening) {
      stopListening();
      setStatus('Voice recognition stopped');
      setStatusType('info');
    } else {
      startListening();
      setStatus('Listening for voice commands...');
      setStatusType('success');
    }
  };

  const handleSpeak = (text) => {
    speak(text);
    setStatus(`Speaking: "${text.substring(0, 50)}..."`);
    setStatusType('info');
  };

  if (!isSupported) {
    return (
      <DrawerOverlay isOpen={isOpen} onClick={onClose}>
        <DrawerContainer isOpen={isOpen} onClick={e => e.stopPropagation()}>
          <DrawerHeader>
            <DrawerTitle>Voice Coach</DrawerTitle>
            <DrawerSubtitle>Voice features not supported in this browser</DrawerSubtitle>
            <CloseButton onClick={onClose} aria-label="Close voice coach">×</CloseButton>
          </DrawerHeader>
          <DrawerContent>
            <StatusIndicator type="error">
              Voice recognition is not supported in your browser. Please use Chrome, Firefox, or Safari for voice features.
            </StatusIndicator>
          </DrawerContent>
        </DrawerContainer>
      </DrawerOverlay>
    );
  }

  return (
    <DrawerOverlay isOpen={isOpen} onClick={onClose}>
      <DrawerContainer isOpen={isOpen} onClick={e => e.stopPropagation()}>
        <DrawerHeader>
          <DrawerTitle>Voice Coach</DrawerTitle>
          <DrawerSubtitle>Practice your resume presentation</DrawerSubtitle>
          <CloseButton onClick={onClose} aria-label="Close voice coach">×</CloseButton>
        </DrawerHeader>

        <DrawerContent>
          <VoiceControls>
            <VoiceButton
              isListening={isListening}
              onClick={handleVoiceToggle}
              aria-label={isListening ? 'Stop voice recognition' : 'Start voice recognition'}
            >
              <span>{isListening ? '🔴' : '🎤'}</span>
              {isListening ? 'Stop Listening' : 'Start Voice Commands'}
            </VoiceButton>

            {status && (
              <StatusIndicator type={statusType}>
                {status}
              </StatusIndicator>
            )}
          </VoiceControls>

          {lastTranscript && (
            <CoachingSection>
              <SectionTitle>Last Command</SectionTitle>
              <TranscriptBox>
                "{lastTranscript}"
              </TranscriptBox>
            </CoachingSection>
          )}

          <CoachingSection>
            <SectionTitle>Available Voice Commands</SectionTitle>
            <CommandsList>
              {voiceCommands.map((cmd, index) => (
                <CommandItem key={index}>
                  <CommandText>"{cmd.command}"</CommandText>
                  <CommandDescription>{cmd.description}</CommandDescription>
                </CommandItem>
              ))}
            </CommandsList>
          </CoachingSection>

          {coachingData && (
            <>
              <CoachingSection>
                <SectionTitle>Speaking Tips</SectionTitle>
                <TipsList>
                  {coachingData.tips.map((tip, index) => (
                    <TipItem key={index}>
                      {tip}
                      <button
                        onClick={() => handleSpeak(tip)}
                        style={{
                          marginLeft: '0.5rem',
                          background: 'none',
                          border: 'none',
                          cursor: 'pointer',
                          fontSize: '0.75rem'
                        }}
                        title="Listen to this tip"
                      >
                        🔊
                      </button>
                    </TipItem>
                  ))}
                </TipsList>
              </CoachingSection>

              <CoachingSection>
                <SectionTitle>Practice Points</SectionTitle>
                <TipsList>
                  {coachingData.practicePoints.map((point, index) => (
                    <TipItem key={index}>
                      {point}
                      <button
                        onClick={() => handleSpeak(point)}
                        style={{
                          marginLeft: '0.5rem',
                          background: 'none',
                          border: 'none',
                          cursor: 'pointer',
                          fontSize: '0.75rem'
                        }}
                        title="Listen to this practice point"
                      >
                        🔊
                      </button>
                    </TipItem>
                  ))}
                </TipsList>
              </CoachingSection>
            </>
          )}
        </DrawerContent>
      </DrawerContainer>
    </DrawerOverlay>
  );
}

export default VoiceCoachDrawer;