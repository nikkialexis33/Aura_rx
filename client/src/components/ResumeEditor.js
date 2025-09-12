import React, { useState, useEffect } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import styled from 'styled-components';
import { v4 as uuidv4 } from 'uuid';
import ClassicTemplate from '../templates/ClassicTemplate';
import CompactTemplate from '../templates/CompactTemplate';
import CreativeTemplate from '../templates/CreativeTemplate';
import ModernTemplate from '../templates/ModernTemplate';
import VoiceMic from './VoiceMic';
import FeedbackDrawer from './FeedbackDrawer';
import { useVoice } from '../hooks/useVoice';

const EditorContainer = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;
  height: calc(100vh - 120px);
  max-width: 1400px;
  margin: 0 auto;
  
  @media (max-width: 1200px) {
    grid-template-columns: 1fr;
    gap: 1rem;
  }
`;

const FormPanel = styled.div`
  background: white;
  border-radius: 12px;
  padding: 2rem;
  overflow-y: auto;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
`;

const PreviewPanel = styled.div`
  background: white;
  border-radius: 12px;
  padding: 1rem;
  overflow-y: auto;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
  position: relative;
`;

const FormSection = styled.div`
  margin-bottom: 2rem;
  border-bottom: 1px solid #e2e8f0;
  padding-bottom: 1.5rem;
  
  &:last-child {
    border-bottom: none;
    margin-bottom: 0;
  }
`;

const SectionTitle = styled.h2`
  font-size: 1.5rem;
  color: #1a202c;
  margin-bottom: 1rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const FormRow = styled.div`
  display: grid;
  grid-template-columns: ${props => props.columns || '1fr 1fr'};
  gap: 1rem;
  margin-bottom: 1rem;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  margin-bottom: 1rem;
`;

const Label = styled.label`
  font-size: 0.875rem;
  font-weight: 600;
  color: #374151;
  margin-bottom: 0.5rem;
`;

const Input = styled.input`
  padding: 0.75rem;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  font-size: 1rem;
  transition: border-color 0.2s;
  
  &:focus {
    outline: none;
    border-color: #667eea;
    box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
  }
  
  &:disabled {
    background: #f9fafb;
    color: #6b7280;
  }
`;

const TextArea = styled.textarea`
  padding: 0.75rem;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  font-size: 1rem;
  min-height: 100px;
  resize: vertical;
  transition: border-color 0.2s;
  
  &:focus {
    outline: none;
    border-color: #667eea;
    box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
  }
`;

const Select = styled.select`
  padding: 0.75rem;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  font-size: 1rem;
  background: white;
  
  &:focus {
    outline: none;
    border-color: #667eea;
    box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
  }
`;

const Button = styled.button`
  background: ${props => 
    props.variant === 'danger' ? '#dc2626' :
    props.variant === 'secondary' ? '#6b7280' :
    '#667eea'
  };
  color: white;
  border: none;
  padding: 0.75rem 1rem;
  border-radius: 6px;
  font-size: 0.875rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
  
  &:hover {
    background: ${props => 
      props.variant === 'danger' ? '#b91c1c' :
      props.variant === 'secondary' ? '#4b5563' :
      '#5a67d8'
    };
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

const ButtonGroup = styled.div`
  display: flex;
  gap: 0.5rem;
  margin-top: 1rem;
`;

const ExperienceItem = styled.div`
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  padding: 1rem;
  margin-bottom: 1rem;
  background: #f9fafb;
`;

const BulletInput = styled.div`
  display: flex;
  gap: 0.5rem;
  margin-bottom: 0.5rem;
  align-items: center;
`;

const RewriteButton = styled.button`
  background: #10b981;
  color: white;
  border: none;
  padding: 0.25rem 0.5rem;
  border-radius: 4px;
  font-size: 0.75rem;
  cursor: pointer;
  
  &:hover {
    background: #059669;
  }
  
  &:disabled {
    background: #9ca3af;
    cursor: not-allowed;
  }
`;

const ToolbarActions = styled.div`
  position: sticky;
  top: 1rem;
  background: white;
  padding: 1rem;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  margin-bottom: 1rem;
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
`;

const templates = {
  classic: ClassicTemplate,
  compact: CompactTemplate,
  creative: CreativeTemplate,
  modern: ModernTemplate
};

const initialResumeData = {
  personalInfo: {
    fullName: '',
    email: '',
    phone: '',
    address: '',
    linkedIn: '',
    website: '',
    summary: ''
  },
  experience: [],
  education: [],
  skills: [],
  projects: [],
  achievements: []
};

function ResumeEditor() {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const [resumeData, setResumeData] = useState(initialResumeData);
  const [currentTemplate, setCurrentTemplate] = useState(
    searchParams.get('template') || 'classic'
  );
  const [isLoading, setIsLoading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [showFeedback, setShowFeedback] = useState(false);
  const [feedback, setFeedback] = useState(null);
  const { setVoiceCoachOpen } = useVoice();

  // Load existing resume if ID is provided
  useEffect(() => {
    if (id) {
      loadResume(id);
    }
  }, [id]);

  // Voice command handler
  useEffect(() => {
    const handleVoiceCommand = (event) => {
      const { action, params } = event.detail;
      
      switch (action) {
        case 'add_bullet':
          addBulletPoint(params.section);
          break;
        case 'rewrite_content':
          // Handle content rewrite
          break;
        case 'change_template':
          if (params.template) {
            setCurrentTemplate(params.template);
          }
          break;
        case 'save_resume':
          handleSave();
          break;
        case 'export_resume':
          handleExport(params.format);
          break;
        case 'get_feedback':
          handleGetFeedback();
          break;
        default:
          console.log('Unknown voice command:', action);
          break;
      }
    };

    window.addEventListener('voiceCommand', handleVoiceCommand);
    return () => window.removeEventListener('voiceCommand', handleVoiceCommand);
  }, [resumeData, handleSave, handleExport, handleGetFeedback]);

  const loadResume = async (resumeId) => {
    setIsLoading(true);
    try {
      const response = await fetch(`/api/resumes/${resumeId}`);
      const data = await response.json();
      setResumeData(data);
      setCurrentTemplate(data.currentTemplate || 'classic');
    } catch (error) {
      console.error('Failed to load resume:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSave = async () => {
    setIsSaving(true);
    try {
      const payload = {
        ...resumeData,
        currentTemplate,
        title: resumeData.personalInfo.fullName || 'Untitled Resume'
      };

      const url = id ? `/api/resumes/${id}` : '/api/resumes';
      const method = id ? 'PUT' : 'POST';
      
      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (response.ok) {
        const result = await response.json();
        if (!id && result.id) {
          window.history.replaceState({}, '', `/editor/${result.id}`);
        }
      }
    } catch (error) {
      console.error('Failed to save resume:', error);
    } finally {
      setIsSaving(false);
    }
  };

  const handleExport = async (format = 'pdf') => {
    try {
      const response = await fetch(`/api/export/${format}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          resumeData: { ...resumeData, currentTemplate },
          template: currentTemplate
        })
      });

      if (response.ok) {
        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${resumeData.personalInfo.fullName || 'resume'}.${format}`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        window.URL.revokeObjectURL(url);
      }
    } catch (error) {
      console.error('Export failed:', error);
    }
  };

  const handleGetFeedback = async () => {
    setIsLoading(true);
    try {
      const response = await fetch('/api/ai/evaluate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ resumeData })
      });
      
      const feedbackData = await response.json();
      setFeedback(feedbackData);
      setShowFeedback(true);
    } catch (error) {
      console.error('Failed to get feedback:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const updatePersonalInfo = (field, value) => {
    setResumeData(prev => ({
      ...prev,
      personalInfo: { ...prev.personalInfo, [field]: value }
    }));
  };

  const addExperience = () => {
    const newExp = {
      id: uuidv4(),
      company: '',
      position: '',
      startDate: '',
      endDate: '',
      current: false,
      location: '',
      bullets: ['']
    };
    setResumeData(prev => ({
      ...prev,
      experience: [...prev.experience, newExp]
    }));
  };

  const updateExperience = (id, field, value) => {
    setResumeData(prev => ({
      ...prev,
      experience: prev.experience.map(exp =>
        exp.id === id ? { ...exp, [field]: value } : exp
      )
    }));
  };

  const addBulletPoint = (experienceId) => {
    setResumeData(prev => ({
      ...prev,
      experience: prev.experience.map(exp =>
        exp.id === experienceId
          ? { ...exp, bullets: [...exp.bullets, ''] }
          : exp
      )
    }));
  };

  const updateBullet = (experienceId, bulletIndex, value) => {
    setResumeData(prev => ({
      ...prev,
      experience: prev.experience.map(exp =>
        exp.id === experienceId
          ? {
              ...exp,
              bullets: exp.bullets.map((bullet, idx) =>
                idx === bulletIndex ? value : bullet
              )
            }
          : exp
      )
    }));
  };

  const rewriteBullet = async (experienceId, bulletIndex) => {
    const experience = resumeData.experience.find(exp => exp.id === experienceId);
    const bullet = experience.bullets[bulletIndex];
    
    if (!bullet.trim()) return;

    try {
      const response = await fetch('/api/ai/rewrite-bullet', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          bullet,
          context: `${experience.position} at ${experience.company}`
        })
      });
      
      const result = await response.json();
      if (result.rewritten) {
        updateBullet(experienceId, bulletIndex, result.rewritten);
      }
    } catch (error) {
      console.error('Failed to rewrite bullet:', error);
    }
  };

  const addSkill = () => {
    setResumeData(prev => ({
      ...prev,
      skills: [...prev.skills, '']
    }));
  };

  const updateSkill = (index, value) => {
    setResumeData(prev => ({
      ...prev,
      skills: prev.skills.map((skill, idx) => (idx === index ? value : skill))
    }));
  };

  const removeSkill = (index) => {
    setResumeData(prev => ({
      ...prev,
      skills: prev.skills.filter((_, idx) => idx !== index)
    }));
  };

  const TemplateComponent = templates[currentTemplate];

  if (isLoading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '50vh' }}>
        <div className="spinner"></div>
      </div>
    );
  }

  return (
    <>
      <EditorContainer>
        <FormPanel>
          <ToolbarActions>
            <Select
              value={currentTemplate}
              onChange={(e) => setCurrentTemplate(e.target.value)}
              aria-label="Select resume template"
            >
              <option value="classic">Classic</option>
              <option value="modern">Modern</option>
              <option value="compact">Compact</option>
              <option value="creative">Creative</option>
            </Select>
            <Button onClick={handleSave} disabled={isSaving}>
              {isSaving ? 'Saving...' : 'Save'}
            </Button>
            <Button onClick={() => handleExport('pdf')}>Export PDF</Button>
            <Button onClick={handleGetFeedback}>Get AI Feedback</Button>
            <Button onClick={() => setVoiceCoachOpen(true)}>Voice Coach</Button>
          </ToolbarActions>

          {/* Personal Information Section */}
          <FormSection>
            <SectionTitle>Personal Information</SectionTitle>
            <FormRow>
              <FormGroup>
                <Label htmlFor="fullName">Full Name *</Label>
                <Input
                  id="fullName"
                  type="text"
                  value={resumeData.personalInfo.fullName}
                  onChange={(e) => updatePersonalInfo('fullName', e.target.value)}
                  placeholder="John Doe"
                  required
                />
              </FormGroup>
              <FormGroup>
                <Label htmlFor="email">Email *</Label>
                <Input
                  id="email"
                  type="email"
                  value={resumeData.personalInfo.email}
                  onChange={(e) => updatePersonalInfo('email', e.target.value)}
                  placeholder="john@example.com"
                  required
                />
              </FormGroup>
            </FormRow>
            <FormRow>
              <FormGroup>
                <Label htmlFor="phone">Phone</Label>
                <Input
                  id="phone"
                  type="tel"
                  value={resumeData.personalInfo.phone}
                  onChange={(e) => updatePersonalInfo('phone', e.target.value)}
                  placeholder="(555) 123-4567"
                />
              </FormGroup>
              <FormGroup>
                <Label htmlFor="address">Address</Label>
                <Input
                  id="address"
                  type="text"
                  value={resumeData.personalInfo.address}
                  onChange={(e) => updatePersonalInfo('address', e.target.value)}
                  placeholder="City, State"
                />
              </FormGroup>
            </FormRow>
            <FormRow>
              <FormGroup>
                <Label htmlFor="linkedIn">LinkedIn</Label>
                <Input
                  id="linkedIn"
                  type="url"
                  value={resumeData.personalInfo.linkedIn}
                  onChange={(e) => updatePersonalInfo('linkedIn', e.target.value)}
                  placeholder="linkedin.com/in/johndoe"
                />
              </FormGroup>
              <FormGroup>
                <Label htmlFor="website">Website</Label>
                <Input
                  id="website"
                  type="url"
                  value={resumeData.personalInfo.website}
                  onChange={(e) => updatePersonalInfo('website', e.target.value)}
                  placeholder="johndoe.com"
                />
              </FormGroup>
            </FormRow>
            <FormGroup>
              <Label htmlFor="summary">Professional Summary</Label>
              <TextArea
                id="summary"
                value={resumeData.personalInfo.summary}
                onChange={(e) => updatePersonalInfo('summary', e.target.value)}
                placeholder="Brief professional summary highlighting your key strengths and experience..."
              />
            </FormGroup>
          </FormSection>

          {/* Experience Section */}
          <FormSection>
            <SectionTitle>
              Professional Experience
              <Button onClick={addExperience} style={{ marginLeft: 'auto', fontSize: '0.75rem', padding: '0.5rem' }}>
                Add Experience
              </Button>
            </SectionTitle>
            {resumeData.experience.map((exp) => (
              <ExperienceItem key={exp.id}>
                <FormRow>
                  <FormGroup>
                    <Label>Company</Label>
                    <Input
                      value={exp.company}
                      onChange={(e) => updateExperience(exp.id, 'company', e.target.value)}
                      placeholder="Company Name"
                    />
                  </FormGroup>
                  <FormGroup>
                    <Label>Position</Label>
                    <Input
                      value={exp.position}
                      onChange={(e) => updateExperience(exp.id, 'position', e.target.value)}
                      placeholder="Job Title"
                    />
                  </FormGroup>
                </FormRow>
                <FormRow columns="1fr 1fr 1fr">
                  <FormGroup>
                    <Label>Start Date</Label>
                    <Input
                      value={exp.startDate}
                      onChange={(e) => updateExperience(exp.id, 'startDate', e.target.value)}
                      placeholder="MM/YYYY"
                    />
                  </FormGroup>
                  <FormGroup>
                    <Label>End Date</Label>
                    <Input
                      value={exp.endDate}
                      onChange={(e) => updateExperience(exp.id, 'endDate', e.target.value)}
                      placeholder="MM/YYYY"
                      disabled={exp.current}
                    />
                  </FormGroup>
                  <FormGroup>
                    <Label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <input
                        type="checkbox"
                        checked={exp.current}
                        onChange={(e) => updateExperience(exp.id, 'current', e.target.checked)}
                      />
                      Current Position
                    </Label>
                  </FormGroup>
                </FormRow>
                <FormGroup>
                  <Label>Responsibilities & Achievements</Label>
                  {exp.bullets.map((bullet, bulletIndex) => (
                    <BulletInput key={bulletIndex}>
                      <Input
                        value={bullet}
                        onChange={(e) => updateBullet(exp.id, bulletIndex, e.target.value)}
                        placeholder="• Describe your responsibility or achievement..."
                        style={{ flex: 1 }}
                      />
                      <RewriteButton
                        onClick={() => rewriteBullet(exp.id, bulletIndex)}
                        title="Rewrite with AI"
                      >
                        ✨ AI
                      </RewriteButton>
                    </BulletInput>
                  ))}
                  <Button
                    onClick={() => addBulletPoint(exp.id)}
                    style={{ fontSize: '0.75rem', padding: '0.5rem', marginTop: '0.5rem' }}
                  >
                    Add Bullet Point
                  </Button>
                </FormGroup>
              </ExperienceItem>
            ))}
          </FormSection>

          {/* Skills Section */}
          <FormSection>
            <SectionTitle>
              Skills
              <Button onClick={addSkill} style={{ marginLeft: 'auto', fontSize: '0.75rem', padding: '0.5rem' }}>
                Add Skill
              </Button>
            </SectionTitle>
            {resumeData.skills.map((skill, index) => (
              <FormRow key={index}>
                <Input
                  value={skill}
                  onChange={(e) => updateSkill(index, e.target.value)}
                  placeholder="Skill name"
                />
                <Button variant="danger" onClick={() => removeSkill(index)}>
                  Remove
                </Button>
              </FormRow>
            ))}
          </FormSection>
        </FormPanel>

        <PreviewPanel>
          <TemplateComponent resumeData={{ ...resumeData, currentTemplate }} />
        </PreviewPanel>
      </EditorContainer>

      <VoiceMic />
      
      <FeedbackDrawer
        isOpen={showFeedback}
        onClose={() => setShowFeedback(false)}
        feedback={feedback}
        resumeData={resumeData}
        onApplyRewrite={(field, newContent) => {
          // Apply AI rewrite to resume data
          console.log('Applying rewrite:', field, newContent);
        }}
      />
    </>
  );
}

export default ResumeEditor;