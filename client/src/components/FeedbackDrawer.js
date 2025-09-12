import React, { useState } from 'react';
import styled from 'styled-components';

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
  left: 0;
  top: 0;
  bottom: 0;
  width: 400px;
  background: white;
  box-shadow: 4px 0 20px rgba(0, 0, 0, 0.1);
  transform: translateX(${props => props.isOpen ? '0' : '-100%'});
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
  background: linear-gradient(135deg, #10b981 0%, #059669 100%);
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

const OverallScore = styled.div`
  background: linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%);
  border: 1px solid #bae6fd;
  border-radius: 8px;
  padding: 1.5rem;
  margin-bottom: 2rem;
  text-align: center;
`;

const ScoreDisplay = styled.div`
  font-size: 3rem;
  font-weight: 700;
  color: #0ea5e9;
  margin-bottom: 0.5rem;
`;

const ScoreSummary = styled.p`
  font-size: 1rem;
  color: #0369a1;
  margin: 0 0 1rem 0;
  line-height: 1.5;
`;

const ImprovementsList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
`;

const ImprovementItem = styled.li`
  background: #fef3c7;
  border: 1px solid #fbbf24;
  border-radius: 6px;
  padding: 0.75rem;
  margin-bottom: 0.5rem;
  font-size: 0.875rem;
  color: #92400e;
  
  &:before {
    content: "⚡";
    margin-right: 0.5rem;
  }
`;

const SectionFeedback = styled.div`
  margin-bottom: 1.5rem;
`;

const SectionTitle = styled.h3`
  font-size: 1.125rem;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 0.75rem 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const SectionScore = styled.span`
  background: ${props => {
    const score = props.score;
    if (score >= 80) return '#10b981';
    if (score >= 60) return '#f59e0b';
    return '#ef4444';
  }};
  color: white;
  padding: 0.25rem 0.5rem;
  border-radius: 12px;
  font-size: 0.75rem;
  font-weight: 600;
`;

const FeedbackText = styled.p`
  font-size: 0.875rem;
  color: #4b5563;
  margin: 0 0 1rem 0;
  line-height: 1.5;
`;

const SuggestionsList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
`;

const SuggestionItem = styled.li`
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 6px;
  padding: 0.75rem;
  margin-bottom: 0.5rem;
  font-size: 0.875rem;
  color: #374151;
  position: relative;
  
  &:before {
    content: "💡";
    margin-right: 0.5rem;
  }
`;

const RewriteButton = styled.button`
  background: #667eea;
  color: white;
  border: none;
  padding: 0.5rem 1rem;
  border-radius: 6px;
  font-size: 0.75rem;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s;
  margin-top: 0.5rem;
  
  &:hover {
    background: #5a67d8;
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

const NoFeedbackMessage = styled.div`
  text-align: center;
  padding: 3rem 1rem;
  color: #6b7280;
`;

const LoadingSpinner = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 3rem;
`;

const RewriteSection = styled.div`
  background: #f0f9ff;
  border: 1px solid #bae6fd;
  border-radius: 8px;
  padding: 1rem;
  margin-top: 1rem;
`;

const RewriteTitle = styled.h4`
  font-size: 1rem;
  font-weight: 600;
  color: #0369a1;
  margin: 0 0 0.5rem 0;
`;

const RewriteContent = styled.div`
  background: white;
  border: 1px solid #e0f2fe;
  border-radius: 6px;
  padding: 0.75rem;
  font-size: 0.875rem;
  color: #374151;
  margin-bottom: 0.75rem;
`;

const RewriteActions = styled.div`
  display: flex;
  gap: 0.5rem;
`;

const ActionButton = styled.button`
  background: ${props => props.variant === 'accept' ? '#10b981' : 'transparent'};
  color: ${props => props.variant === 'accept' ? 'white' : '#6b7280'};
  border: 1px solid ${props => props.variant === 'accept' ? '#10b981' : '#d1d5db'};
  padding: 0.5rem 0.75rem;
  border-radius: 4px;
  font-size: 0.75rem;
  cursor: pointer;
  transition: all 0.2s;
  
  &:hover {
    background: ${props => props.variant === 'accept' ? '#059669' : '#f3f4f6'};
  }
  
  &:focus-visible {
    outline: 2px solid #3b82f6;
    outline-offset: 2px;
  }
`;

function FeedbackDrawer({ isOpen, onClose, feedback, resumeData, onApplyRewrite }) {
  const [rewriteRequests, setRewriteRequests] = useState({});
  const [isRewriting, setIsRewriting] = useState(false);

  const handleRewriteField = async (sectionName, fieldType) => {
    setIsRewriting(true);
    
    try {
      let content = '';
      
      // Get the content to rewrite based on section and field type
      switch (sectionName) {
        case 'summary':
          content = resumeData.personalInfo.summary;
          break;
        case 'experience':
          // For now, rewrite the first experience's first bullet
          if (resumeData.experience.length > 0 && resumeData.experience[0].bullets.length > 0) {
            content = resumeData.experience[0].bullets[0];
          }
          break;
        default:
          content = 'Sample content to rewrite';
      }
      
      if (!content.trim()) {
        alert('No content to rewrite in this section');
        return;
      }
      
      const response = await fetch('/api/ai/rewrite-field', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          field: sectionName,
          content: content,
          tone: 'professional'
        })
      });
      
      const result = await response.json();
      
      if (result.rewritten) {
        setRewriteRequests(prev => ({
          ...prev,
          [sectionName]: {
            original: content,
            rewritten: result.rewritten,
            explanation: result.explanation,
            field: fieldType
          }
        }));
      }
    } catch (error) {
      console.error('Failed to rewrite content:', error);
      alert('Failed to rewrite content. Please try again.');
    } finally {
      setIsRewriting(false);
    }
  };

  const handleAcceptRewrite = (sectionName) => {
    const rewrite = rewriteRequests[sectionName];
    if (rewrite && onApplyRewrite) {
      onApplyRewrite(sectionName, rewrite.rewritten);
    }
    
    setRewriteRequests(prev => {
      const newRequests = { ...prev };
      delete newRequests[sectionName];
      return newRequests;
    });
  };

  const handleRejectRewrite = (sectionName) => {
    setRewriteRequests(prev => {
      const newRequests = { ...prev };
      delete newRequests[sectionName];
      return newRequests;
    });
  };

  const getSectionDisplayName = (sectionName) => {
    const names = {
      summary: 'Professional Summary',
      experience: 'Work Experience',
      education: 'Education',
      skills: 'Skills'
    };
    return names[sectionName] || sectionName;
  };

  if (!feedback) {
    return (
      <DrawerOverlay isOpen={isOpen} onClick={onClose}>
        <DrawerContainer isOpen={isOpen} onClick={e => e.stopPropagation()}>
          <DrawerHeader>
            <DrawerTitle>AI Feedback</DrawerTitle>
            <DrawerSubtitle>Get personalized resume recommendations</DrawerSubtitle>
            <CloseButton onClick={onClose} aria-label="Close feedback">×</CloseButton>
          </DrawerHeader>
          <DrawerContent>
            <NoFeedbackMessage>
              <div className="spinner" style={{ marginBottom: '1rem' }}></div>
              <p>Click "Get AI Feedback" to analyze your resume</p>
            </NoFeedbackMessage>
          </DrawerContent>
        </DrawerContainer>
      </DrawerOverlay>
    );
  }

  return (
    <DrawerOverlay isOpen={isOpen} onClick={onClose}>
      <DrawerContainer isOpen={isOpen} onClick={e => e.stopPropagation()}>
        <DrawerHeader>
          <DrawerTitle>AI Feedback</DrawerTitle>
          <DrawerSubtitle>Personalized recommendations for your resume</DrawerSubtitle>
          <CloseButton onClick={onClose} aria-label="Close feedback">×</CloseButton>
        </DrawerHeader>

        <DrawerContent>
          {/* Overall Score */}
          {feedback.overall && (
            <OverallScore>
              <ScoreDisplay>{feedback.overall.score}/100</ScoreDisplay>
              <ScoreSummary>{feedback.overall.summary}</ScoreSummary>
              {feedback.overall.improvements && feedback.overall.improvements.length > 0 && (
                <ImprovementsList>
                  {feedback.overall.improvements.map((improvement, index) => (
                    <ImprovementItem key={index}>{improvement}</ImprovementItem>
                  ))}
                </ImprovementsList>
              )}
            </OverallScore>
          )}

          {/* Section-specific feedback */}
          {feedback.sections && Object.entries(feedback.sections).map(([sectionName, sectionData]) => (
            <SectionFeedback key={sectionName}>
              <SectionTitle>
                {getSectionDisplayName(sectionName)}
                <SectionScore score={sectionData.score}>
                  {sectionData.score}/100
                </SectionScore>
              </SectionTitle>
              
              <FeedbackText>{sectionData.feedback}</FeedbackText>
              
              {sectionData.suggestions && sectionData.suggestions.length > 0 && (
                <SuggestionsList>
                  {sectionData.suggestions.map((suggestion, index) => (
                    <SuggestionItem key={index}>{suggestion}</SuggestionItem>
                  ))}
                </SuggestionsList>
              )}
              
              <RewriteButton
                onClick={() => handleRewriteField(sectionName, 'content')}
                disabled={isRewriting}
              >
                {isRewriting ? 'Rewriting...' : '✨ AI Rewrite'}
              </RewriteButton>
              
              {/* Show rewrite suggestions */}
              {rewriteRequests[sectionName] && (
                <RewriteSection>
                  <RewriteTitle>AI Rewrite Suggestion</RewriteTitle>
                  <RewriteContent>
                    {rewriteRequests[sectionName].rewritten}
                  </RewriteContent>
                  {rewriteRequests[sectionName].explanation && (
                    <FeedbackText>
                      <strong>Why this is better:</strong> {rewriteRequests[sectionName].explanation}
                    </FeedbackText>
                  )}
                  <RewriteActions>
                    <ActionButton
                      variant="accept"
                      onClick={() => handleAcceptRewrite(sectionName)}
                    >
                      Accept
                    </ActionButton>
                    <ActionButton
                      onClick={() => handleRejectRewrite(sectionName)}
                    >
                      Reject
                    </ActionButton>
                  </RewriteActions>
                </RewriteSection>
              )}
            </SectionFeedback>
          ))}

          {/* Loading state */}
          {isRewriting && (
            <LoadingSpinner>
              <div className="spinner"></div>
            </LoadingSpinner>
          )}
        </DrawerContent>
      </DrawerContainer>
    </DrawerOverlay>
  );
}

export default FeedbackDrawer;