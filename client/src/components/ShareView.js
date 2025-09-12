import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import styled from 'styled-components';
import ClassicTemplate from '../templates/ClassicTemplate';
import CompactTemplate from '../templates/CompactTemplate';
import CreativeTemplate from '../templates/CreativeTemplate';
import ModernTemplate from '../templates/ModernTemplate';

const ShareContainer = styled.div`
  max-width: 1000px;
  margin: 0 auto;
  padding: 2rem;
`;

const ShareHeader = styled.div`
  background: white;
  border-radius: 12px;
  padding: 2rem;
  margin-bottom: 2rem;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
  text-align: center;
`;

const ShareTitle = styled.h1`
  font-size: 2rem;
  color: #1a202c;
  margin-bottom: 1rem;
`;

const ShareSubtitle = styled.p`
  font-size: 1.125rem;
  color: #4a5568;
  margin-bottom: 2rem;
`;

const ActionBar = styled.div`
  display: flex;
  justify-content: center;
  gap: 1rem;
  flex-wrap: wrap;
`;

const ActionButton = styled.button`
  background: ${props => 
    props.variant === 'primary' ? '#667eea' :
    props.variant === 'secondary' ? 'white' :
    '#10b981'
  };
  color: ${props => 
    props.variant === 'secondary' ? '#667eea' : 'white'
  };
  border: ${props => 
    props.variant === 'secondary' ? '2px solid #667eea' : 'none'
  };
  padding: 0.75rem 1.5rem;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  
  &:hover {
    background: ${props => 
      props.variant === 'primary' ? '#5a67d8' :
      props.variant === 'secondary' ? '#667eea' :
      '#059669'
    };
    color: white;
    transform: translateY(-2px);
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
  }
  
  &:disabled {
    background: #9ca3af;
    cursor: not-allowed;
    transform: none;
    box-shadow: none;
  }
  
  &:focus-visible {
    outline: 2px solid #3b82f6;
    outline-offset: 2px;
  }
`;

const ResumeViewer = styled.div`
  background: white;
  border-radius: 12px;
  padding: 2rem;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
  min-height: 800px;
`;

const LoadingContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 400px;
  background: white;
  border-radius: 12px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
`;

const LoadingText = styled.p`
  margin-top: 1rem;
  color: #6b7280;
  font-size: 1.125rem;
`;

const ErrorContainer = styled.div`
  text-align: center;
  padding: 3rem;
  background: white;
  border-radius: 12px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
`;

const ErrorIcon = styled.div`
  font-size: 4rem;
  margin-bottom: 1rem;
`;

const ErrorTitle = styled.h2`
  font-size: 1.5rem;
  color: #dc2626;
  margin-bottom: 1rem;
`;

const ErrorMessage = styled.p`
  color: #6b7280;
  font-size: 1.125rem;
  margin-bottom: 2rem;
`;

const ShareInfo = styled.div`
  background: #f0f9ff;
  border: 1px solid #bae6fd;
  border-radius: 8px;
  padding: 1rem;
  margin-bottom: 2rem;
  text-align: center;
`;

const ShareInfoText = styled.p`
  color: #0369a1;
  margin: 0;
  font-size: 0.875rem;
`;

const templates = {
  classic: ClassicTemplate,
  compact: CompactTemplate,
  creative: CreativeTemplate,
  modern: ModernTemplate
};

function ShareView() {
  const { shareId } = useParams();
  const [resumeData, setResumeData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isExporting, setIsExporting] = useState(false);

  useEffect(() => {
    loadSharedResume();
  }, [shareId, loadSharedResume]);

  const loadSharedResume = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await fetch(`/api/resumes/share/${shareId}`);
      
      if (!response.ok) {
        if (response.status === 404) {
          throw new Error('This resume link is not valid or has been removed.');
        } else {
          throw new Error('Failed to load the shared resume.');
        }
      }
      
      const data = await response.json();
      setResumeData(data);
    } catch (err) {
      console.error('Failed to load shared resume:', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleExportPDF = async (format = 'letter') => {
    if (!resumeData) return;
    
    setIsExporting(true);
    try {
      const response = await fetch('/api/export/pdf', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          resumeData,
          template: resumeData.currentTemplate || 'classic',
          format
        })
      });

      if (response.ok) {
        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${resumeData.personalInfo.fullName || 'resume'}-${format}.pdf`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        window.URL.revokeObjectURL(url);
      } else {
        throw new Error('Failed to export PDF');
      }
    } catch (error) {
      console.error('Export failed:', error);
      alert('Failed to export PDF. Please try again.');
    } finally {
      setIsExporting(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      alert('Link copied to clipboard!');
    } catch (error) {
      console.error('Failed to copy link:', error);
      // Fallback for browsers that don't support clipboard API
      const textArea = document.createElement('textarea');
      textArea.value = window.location.href;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
      alert('Link copied to clipboard!');
    }
  };

  if (loading) {
    return (
      <ShareContainer>
        <LoadingContainer>
          <div className="spinner"></div>
          <LoadingText>Loading shared resume...</LoadingText>
        </LoadingContainer>
      </ShareContainer>
    );
  }

  if (error) {
    return (
      <ShareContainer>
        <ErrorContainer>
          <ErrorIcon>❌</ErrorIcon>
          <ErrorTitle>Resume Not Found</ErrorTitle>
          <ErrorMessage>{error}</ErrorMessage>
          <ActionButton 
            variant="primary" 
            onClick={() => window.location.href = '/'}
          >
            Go to Homepage
          </ActionButton>
        </ErrorContainer>
      </ShareContainer>
    );
  }

  if (!resumeData) {
    return (
      <ShareContainer>
        <ErrorContainer>
          <ErrorIcon>⚠️</ErrorIcon>
          <ErrorTitle>No Resume Data</ErrorTitle>
          <ErrorMessage>The resume data could not be loaded.</ErrorMessage>
          <ActionButton 
            variant="primary" 
            onClick={() => window.location.href = '/'}
          >
            Go to Homepage
          </ActionButton>
        </ErrorContainer>
      </ShareContainer>
    );
  }

  const TemplateComponent = templates[resumeData.currentTemplate] || ClassicTemplate;

  return (
    <ShareContainer>
      <ShareHeader className="no-print">
        <ShareTitle>{resumeData.personalInfo.fullName}'s Resume</ShareTitle>
        <ShareSubtitle>
          Shared via Aura RX - Professional Resume Builder
        </ShareSubtitle>
        
        <ShareInfo>
          <ShareInfoText>
            This resume was created with Aura RX's AI-powered resume builder. 
            Create your own professional resume at aura-rx.com
          </ShareInfoText>
        </ShareInfo>
        
        <ActionBar>
          <ActionButton
            variant="primary"
            onClick={() => handleExportPDF('letter')}
            disabled={isExporting}
            title="Download as PDF (Letter size)"
          >
            {isExporting ? '⏳' : '📄'} Download PDF (Letter)
          </ActionButton>
          
          <ActionButton
            variant="secondary"
            onClick={() => handleExportPDF('a4')}
            disabled={isExporting}
            title="Download as PDF (A4 size)"
          >
            {isExporting ? '⏳' : '📄'} Download PDF (A4)
          </ActionButton>
          
          <ActionButton
            onClick={handlePrint}
            title="Print this resume"
          >
            🖨️ Print
          </ActionButton>
          
          <ActionButton
            onClick={handleCopyLink}
            title="Copy link to share"
          >
            🔗 Copy Link
          </ActionButton>
        </ActionBar>
      </ShareHeader>

      <ResumeViewer>
        <TemplateComponent resumeData={resumeData} />
      </ResumeViewer>
      
      {/* Print-specific footer */}
      <div style={{ display: 'none' }} className="print-only">
        <div style={{ 
          marginTop: '2rem', 
          padding: '1rem', 
          borderTop: '1px solid #e5e7eb', 
          textAlign: 'center',
          fontSize: '0.75rem',
          color: '#6b7280'
        }}>
          This resume was created with Aura RX - Professional AI Resume Builder
        </div>
      </div>
    </ShareContainer>
  );
}

export default ShareView;