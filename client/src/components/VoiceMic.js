import React, { useState, useRef, useEffect } from 'react';
import styled, { keyframes } from 'styled-components';
import { useVoice } from '../hooks/useVoice';

const pulse = keyframes`
  0% {
    transform: scale(1);
    opacity: 1;
  }
  50% {
    transform: scale(1.2);
    opacity: 0.7;
  }
  100% {
    transform: scale(1);
    opacity: 1;
  }
`;

const MicContainer = styled.div`
  position: fixed;
  bottom: 2rem;
  right: 2rem;
  z-index: 999;
`;

const MicButton = styled.button`
  width: 60px;
  height: 60px;
  border-radius: 50%;
  border: none;
  background: ${props => 
    props.isListening 
      ? 'linear-gradient(135deg, #dc2626 0%, #b91c1c 100%)'
      : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
  };
  color: white;
  font-size: 1.5rem;
  cursor: pointer;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  
  ${props => props.isListening && `
    animation: ${pulse} 1.5s infinite;
  `}
  
  &:hover {
    transform: scale(1.1);
    box-shadow: 0 6px 25px rgba(0, 0, 0, 0.3);
  }
  
  &:active {
    transform: scale(0.95);
  }
  
  &:focus-visible {
    outline: 3px solid #60a5fa;
    outline-offset: 3px;
  }
  
  &:disabled {
    background: #9ca3af;
    cursor: not-allowed;
    animation: none;
    
    &:hover {
      transform: none;
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
    }
  }
`;

const StatusBadge = styled.div`
  position: absolute;
  top: -5px;
  right: -5px;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: ${props => {
    switch(props.status) {
      case 'listening': return '#10b981';
      case 'processing': return '#f59e0b';
      case 'error': return '#dc2626';
      default: return '#6b7280';
    }
  }};
  border: 2px solid white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.7rem;
`;

const Tooltip = styled.div`
  position: absolute;
  bottom: 70px;
  right: 0;
  background: rgba(0, 0, 0, 0.8);
  color: white;
  padding: 0.5rem 0.75rem;
  border-radius: 6px;
  font-size: 0.875rem;
  white-space: nowrap;
  opacity: ${props => props.show ? 1 : 0};
  visibility: ${props => props.show ? 'visible' : 'hidden'};
  transition: opacity 0.2s, visibility 0.2s;
  
  &::after {
    content: '';
    position: absolute;
    top: 100%;
    right: 20px;
    border-left: 5px solid transparent;
    border-right: 5px solid transparent;
    border-top: 5px solid rgba(0, 0, 0, 0.8);
  }
`;

const TranscriptPopup = styled.div`
  position: absolute;
  bottom: 70px;
  right: 0;
  background: white;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  padding: 1rem;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
  max-width: 250px;
  opacity: ${props => props.show ? 1 : 0};
  visibility: ${props => props.show ? 'visible' : 'hidden'};
  transform: translateY(${props => props.show ? '0' : '10px'});
  transition: all 0.3s ease;
`;

const TranscriptText = styled.div`
  font-size: 0.875rem;
  color: #374151;
  margin-bottom: 0.5rem;
  line-height: 1.4;
`;

const TranscriptActions = styled.div`
  display: flex;
  gap: 0.5rem;
`;

const TranscriptAction = styled.button`
  background: #f3f4f6;
  border: 1px solid #d1d5db;
  color: #374151;
  padding: 0.25rem 0.5rem;
  border-radius: 4px;
  font-size: 0.75rem;
  cursor: pointer;
  
  &:hover {
    background: #e5e7eb;
  }
  
  &:focus-visible {
    outline: 2px solid #3b82f6;
    outline-offset: 1px;
  }
`;

function VoiceMic({ onTranscript, onError, disabled = false }) {
  const [showTooltip, setShowTooltip] = useState(false);
  const [showTranscript, setShowTranscript] = useState(false);
  const [micStatus, setMicStatus] = useState('idle'); // idle, listening, processing, error
  const timeoutRef = useRef(null);
  
  const {
    isListening,
    isSupported,
    startListening,
    stopListening,
    lastTranscript,
    isProcessing
  } = useVoice();

  useEffect(() => {
    if (isListening) {
      setMicStatus('listening');
    } else if (isProcessing) {
      setMicStatus('processing');
    } else {
      setMicStatus('idle');
    }
  }, [isListening, isProcessing]);

  useEffect(() => {
    if (lastTranscript) {
      setShowTranscript(true);
      if (onTranscript) {
        onTranscript(lastTranscript);
      }
      
      // Auto-hide transcript after 5 seconds
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
      timeoutRef.current = setTimeout(() => {
        setShowTranscript(false);
      }, 5000);
    }
  }, [lastTranscript, onTranscript]);

  const handleMicClick = () => {
    if (disabled || !isSupported) return;
    
    try {
      if (isListening) {
        stopListening();
      } else {
        startListening();
      }
    } catch (error) {
      console.error('Voice control error:', error);
      setMicStatus('error');
      if (onError) {
        onError(error);
      }
    }
  };

  const handleMouseEnter = () => {
    setShowTooltip(true);
  };

  const handleMouseLeave = () => {
    setShowTooltip(false);
  };

  const handleDismissTranscript = () => {
    setShowTranscript(false);
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
  };

  const handleRetry = () => {
    setShowTranscript(false);
    setMicStatus('idle');
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
  };

  const getMicIcon = () => {
    switch (micStatus) {
      case 'listening':
        return '🔴';
      case 'processing':
        return '⏳';
      case 'error':
        return '❌';
      default:
        return '🎤';
    }
  };

  const getTooltipText = () => {
    if (!isSupported) return 'Voice not supported in this browser';
    if (disabled) return 'Voice controls disabled';
    
    switch (micStatus) {
      case 'listening':
        return 'Click to stop listening';
      case 'processing':
        return 'Processing voice command...';
      case 'error':
        return 'Voice error - click to retry';
      default:
        return 'Click to start voice commands';
    }
  };

  const getStatusIcon = () => {
    switch (micStatus) {
      case 'listening':
        return '🔵';
      case 'processing':
        return '🟡';
      case 'error':
        return '🔴';
      default:
        return '⚫';
    }
  };

  if (!isSupported) {
    return null; // Don't render if voice is not supported
  }

  return (
    <MicContainer>
      <Tooltip show={showTooltip}>
        {getTooltipText()}
      </Tooltip>
      
      <TranscriptPopup show={showTranscript && lastTranscript}>
        <TranscriptText>
          <strong>Heard:</strong> "{lastTranscript}"
        </TranscriptText>
        <TranscriptActions>
          <TranscriptAction onClick={handleDismissTranscript}>
            Dismiss
          </TranscriptAction>
          {micStatus === 'error' && (
            <TranscriptAction onClick={handleRetry}>
              Retry
            </TranscriptAction>
          )}
        </TranscriptActions>
      </TranscriptPopup>
      
      <MicButton
        isListening={isListening}
        disabled={disabled}
        onClick={handleMicClick}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        aria-label={getTooltipText()}
        title={getTooltipText()}
      >
        {getMicIcon()}
        
        <StatusBadge status={micStatus}>
          {getStatusIcon()}
        </StatusBadge>
      </MicButton>
    </MicContainer>
  );
}

export default VoiceMic;