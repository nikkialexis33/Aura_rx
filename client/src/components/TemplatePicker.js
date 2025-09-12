import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import ClassicTemplate from '../templates/ClassicTemplate';
import CompactTemplate from '../templates/CompactTemplate';
import CreativeTemplate from '../templates/CreativeTemplate';
import ModernTemplate from '../templates/ModernTemplate';

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
`;

const Title = styled.h1`
  text-align: center;
  color: white;
  font-size: 2.5rem;
  margin-bottom: 3rem;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
`;

const TemplateGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  margin-bottom: 3rem;
`;

const TemplateCard = styled.div`
  background: white;
  border-radius: 12px;
  padding: 1.5rem;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s, box-shadow 0.3s;
  cursor: pointer;
  
  &:hover {
    transform: translateY(-8px);
    box-shadow: 0 16px 48px rgba(0, 0, 0, 0.2);
  }
  
  ${props => props.selected && `
    border: 3px solid #667eea;
    transform: translateY(-4px);
  `}
`;

const TemplatePreview = styled.div`
  height: 200px;
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  margin-bottom: 1rem;
  overflow: hidden;
  position: relative;
  
  transform: scale(0.25);
  transform-origin: top left;
  width: 400%;
  height: 800px;
`;

const TemplateInfo = styled.div`
  text-align: center;
`;

const TemplateName = styled.h3`
  font-size: 1.25rem;
  font-weight: 600;
  color: #1a202c;
  margin-bottom: 0.5rem;
`;

const TemplateDescription = styled.p`
  font-size: 0.875rem;
  color: #4a5568;
  line-height: 1.5;
  margin-bottom: 1rem;
`;

const SelectButton = styled.button`
  background: ${props => props.selected ? '#667eea' : 'transparent'};
  color: ${props => props.selected ? 'white' : '#667eea'};
  border: 2px solid #667eea;
  padding: 0.75rem 1.5rem;
  border-radius: 6px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
  
  &:hover {
    background: #667eea;
    color: white;
  }
  
  &:focus-visible {
    outline: 2px solid #4c51bf;
    outline-offset: 2px;
  }
`;

const ActionButtons = styled.div`
  display: flex;
  justify-content: center;
  gap: 1rem;
  margin-top: 2rem;
`;

const ActionButton = styled.button`
  background: ${props => props.variant === 'primary' ? '#667eea' : 'white'};
  color: ${props => props.variant === 'primary' ? 'white' : '#667eea'};
  border: 2px solid #667eea;
  padding: 1rem 2rem;
  font-size: 1.1rem;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 600;
  transition: all 0.2s;
  
  &:hover {
    background: ${props => props.variant === 'primary' ? '#5a67d8' : '#667eea'};
    color: white;
  }
  
  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
  
  &:focus-visible {
    outline: 2px solid #4c51bf;
    outline-offset: 2px;
  }
`;

// Sample resume data for previews
const sampleData = {
  personalInfo: {
    fullName: "Jane Smith",
    email: "jane.smith@email.com",
    phone: "(555) 123-4567",
    address: "New York, NY",
    linkedIn: "linkedin.com/in/janesmith",
    summary: "Experienced software engineer with 5+ years in full-stack development and cloud technologies."
  },
  experience: [
    {
      id: "1",
      company: "Tech Corp",
      position: "Senior Software Engineer",
      startDate: "2021",
      endDate: "",
      current: true,
      location: "San Francisco, CA",
      bullets: [
        "Led development of microservices architecture serving 1M+ users",
        "Improved system performance by 40% through optimization initiatives",
        "Mentored 3 junior developers and established coding best practices"
      ]
    },
    {
      id: "2",
      company: "StartupXYZ",
      position: "Full Stack Developer",
      startDate: "2019",
      endDate: "2021",
      current: false,
      location: "Austin, TX",
      bullets: [
        "Built responsive web applications using React and Node.js",
        "Implemented CI/CD pipelines reducing deployment time by 60%"
      ]
    }
  ],
  education: [
    {
      id: "1",
      institution: "University of Technology",
      degree: "Bachelor of Science",
      field: "Computer Science",
      startDate: "2015",
      endDate: "2019",
      gpa: "3.8"
    }
  ],
  skills: [
    "JavaScript", "React", "Node.js", "Python", "AWS", "Docker", "Kubernetes", "SQL"
  ],
  projects: [
    {
      id: "1",
      name: "E-commerce Platform",
      description: "Full-stack e-commerce solution with payment integration",
      technologies: ["React", "Node.js", "MongoDB"],
      startDate: "2022",
      link: "https://github.com/janesmith/ecommerce"
    }
  ],
  achievements: [
    "AWS Certified Solutions Architect",
    "Winner of Internal Hackathon 2022",
    "Published article on cloud architecture"
  ]
};

const templates = [
  {
    id: 'classic',
    name: 'Classic',
    description: 'Traditional, professional format perfect for corporate roles and established industries.',
    component: ClassicTemplate,
    tags: ['Professional', 'Traditional', 'ATS-Friendly']
  },
  {
    id: 'modern',
    name: 'Modern',
    description: 'Clean, contemporary design with sidebar layout ideal for tech and creative roles.',
    component: ModernTemplate,
    tags: ['Contemporary', 'Tech-Focused', 'Clean']
  },
  {
    id: 'compact',
    name: 'Compact',
    description: 'Space-efficient two-column layout that fits more content on a single page.',
    component: CompactTemplate,
    tags: ['Space-Efficient', 'Comprehensive', 'Minimal']
  },
  {
    id: 'creative',
    name: 'Creative',
    description: 'Eye-catching design with gradients and modern styling for creative professionals.',
    component: CreativeTemplate,
    tags: ['Creative', 'Eye-Catching', 'Unique']
  }
];

function TemplatePicker() {
  const [selectedTemplate, setSelectedTemplate] = useState('classic');
  const navigate = useNavigate();

  const handleSelectTemplate = (templateId) => {
    setSelectedTemplate(templateId);
  };

  const handleStartEditing = () => {
    navigate(`/editor?template=${selectedTemplate}`);
  };

  const handleGoHome = () => {
    navigate('/');
  };

  return (
    <Container>
      <Title>Choose Your Resume Template</Title>
      
      <TemplateGrid>
        {templates.map((template) => {
          const TemplateComponent = template.component;
          
          return (
            <TemplateCard
              key={template.id}
              selected={selectedTemplate === template.id}
              onClick={() => handleSelectTemplate(template.id)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  handleSelectTemplate(template.id);
                }
              }}
              aria-label={`Select ${template.name} template`}
            >
              <TemplatePreview>
                <TemplateComponent resumeData={sampleData} />
              </TemplatePreview>
              
              <TemplateInfo>
                <TemplateName>{template.name}</TemplateName>
                <TemplateDescription>{template.description}</TemplateDescription>
                
                <div style={{ marginBottom: '1rem' }}>
                  {template.tags.map((tag) => (
                    <span
                      key={tag}
                      style={{
                        display: 'inline-block',
                        background: '#e2e8f0',
                        color: '#4a5568',
                        padding: '0.25rem 0.5rem',
                        borderRadius: '4px',
                        fontSize: '0.75rem',
                        margin: '0.125rem',
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                
                <SelectButton
                  selected={selectedTemplate === template.id}
                  onClick={(e) => {
                    e.stopPropagation();
                    handleSelectTemplate(template.id);
                  }}
                >
                  {selectedTemplate === template.id ? 'Selected' : 'Select'}
                </SelectButton>
              </TemplateInfo>
            </TemplateCard>
          );
        })}
      </TemplateGrid>

      <ActionButtons>
        <ActionButton onClick={handleGoHome}>
          Back to Home
        </ActionButton>
        <ActionButton
          variant="primary"
          onClick={handleStartEditing}
          disabled={!selectedTemplate}
        >
          Start Creating Resume
        </ActionButton>
      </ActionButtons>
    </Container>
  );
}

export default TemplatePicker;