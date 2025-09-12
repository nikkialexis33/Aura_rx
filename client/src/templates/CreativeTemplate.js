import React from 'react';
import styled from 'styled-components';

const TemplateContainer = styled.div`
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  max-width: 8.5in;
  margin: 0 auto;
  padding: 0;
  min-height: 11in;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
  font-family: 'Helvetica Neue', Arial, sans-serif;
  color: white;
  position: relative;
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff' fill-opacity='0.03'%3E%3Cpath d='m0 40l40-40h-40z'/%3E%3C/g%3E%3C/svg%3E");
  }
  
  @media print {
    box-shadow: none;
    margin: 0;
    background: #667eea !important;
  }
`;

const ContentWrapper = styled.div`
  position: relative;
  z-index: 1;
  padding: 0.5in;
`;

const Header = styled.div`
  text-align: center;
  margin-bottom: 40px;
  padding: 30px;
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border-radius: 15px;
  border: 1px solid rgba(255, 255, 255, 0.2);
`;

const Name = styled.h1`
  font-size: 36px;
  font-weight: 700;
  margin: 0 0 10px 0;
  color: white;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
  letter-spacing: 2px;
`;

const ContactInfo = styled.div`
  font-size: 14px;
  color: rgba(255, 255, 255, 0.9);
  margin-bottom: 15px;
  
  span {
    margin: 0 8px;
  }
`;

const Summary = styled.p`
  font-size: 16px;
  color: rgba(255, 255, 255, 0.95);
  max-width: 500px;
  margin: 0 auto;
  line-height: 1.6;
  font-weight: 300;
`;

const Section = styled.div`
  margin-bottom: 30px;
  background: rgba(255, 255, 255, 0.95);
  border-radius: 12px;
  padding: 25px;
  color: #2d3748;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
`;

const SectionTitle = styled.h2`
  font-size: 20px;
  font-weight: 600;
  color: #667eea;
  margin: 0 0 20px 0;
  text-transform: uppercase;
  letter-spacing: 1px;
  position: relative;
  
  &::after {
    content: '';
    position: absolute;
    bottom: -5px;
    left: 0;
    width: 50px;
    height: 3px;
    background: linear-gradient(90deg, #667eea, #764ba2);
    border-radius: 2px;
  }
`;

const ExperienceItem = styled.div`
  margin-bottom: 20px;
  position: relative;
  
  &::before {
    content: '';
    position: absolute;
    left: -10px;
    top: 8px;
    width: 8px;
    height: 8px;
    background: #667eea;
    border-radius: 50%;
  }
  
  &:not(:last-child)::after {
    content: '';
    position: absolute;
    left: -6px;
    top: 20px;
    width: 1px;
    height: calc(100% + 15px);
    background: linear-gradient(to bottom, #667eea, transparent);
  }
`;

const JobHeader = styled.div`
  margin-bottom: 10px;
  padding-left: 15px;
`;

const Company = styled.div`
  font-size: 18px;
  font-weight: 600;
  color: #1a202c;
  margin-bottom: 2px;
`;

const Position = styled.div`
  font-size: 14px;
  color: #667eea;
  font-weight: 500;
  margin-bottom: 2px;
`;

const DateRange = styled.div`
  font-size: 12px;
  color: #718096;
  font-style: italic;
`;

const BulletList = styled.ul`
  margin: 10px 0 0 30px;
  
  li {
    margin-bottom: 6px;
    font-size: 14px;
    line-height: 1.5;
    color: #4a5568;
    
    &::marker {
      color: #667eea;
    }
  }
`;

const SkillsContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
`;

const Skill = styled.span`
  background: linear-gradient(135deg, #667eea, #764ba2);
  color: white;
  padding: 8px 16px;
  border-radius: 20px;
  font-size: 14px;
  font-weight: 500;
  box-shadow: 0 2px 8px rgba(102, 126, 234, 0.3);
  transition: transform 0.2s;
  
  &:hover {
    transform: translateY(-2px);
  }
`;

const CreativeCard = styled.div`
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.1), rgba(255, 255, 255, 0.05));
  border-radius: 15px;
  padding: 20px;
  margin-bottom: 15px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  backdrop-filter: blur(10px);
`;

const CreativeTemplate = ({ resumeData }) => {
  const { personalInfo, experience, education, skills, projects, achievements } = resumeData;

  return (
    <TemplateContainer role="main" aria-label="Resume content">
      <ContentWrapper>
        <Header>
          <Name>{personalInfo.fullName}</Name>
          <ContactInfo>
            <span>{personalInfo.email}</span>
            <span>•</span>
            <span>{personalInfo.phone}</span>
            <span>•</span>
            <span>{personalInfo.address}</span>
            {personalInfo.linkedIn && (
              <>
                <span>•</span>
                <span>{personalInfo.linkedIn}</span>
              </>
            )}
            {personalInfo.website && (
              <>
                <span>•</span>
                <span>{personalInfo.website}</span>
              </>
            )}
          </ContactInfo>
          {personalInfo.summary && (
            <Summary>{personalInfo.summary}</Summary>
          )}
        </Header>

        {experience && experience.length > 0 && (
          <Section>
            <SectionTitle>Professional Journey</SectionTitle>
            {experience.map((job) => (
              <ExperienceItem key={job.id}>
                <JobHeader>
                  <Company>{job.company}</Company>
                  <Position>{job.position}</Position>
                  <DateRange>
                    {job.startDate} - {job.current ? 'Present' : job.endDate}
                  </DateRange>
                </JobHeader>
                {job.bullets && job.bullets.length > 0 && (
                  <BulletList>
                    {job.bullets.map((bullet, index) => (
                      <li key={index}>{bullet}</li>
                    ))}
                  </BulletList>
                )}
              </ExperienceItem>
            ))}
          </Section>
        )}

        {education && education.length > 0 && (
          <Section>
            <SectionTitle>Academic Excellence</SectionTitle>
            {education.map((edu) => (
              <CreativeCard key={edu.id}>
                <Company>{edu.institution}</Company>
                <Position>{edu.degree} in {edu.field}</Position>
                <DateRange>
                  {edu.startDate} - {edu.endDate || 'Present'}
                </DateRange>
                {edu.gpa && (
                  <div style={{ fontSize: '14px', color: '#667eea', marginTop: '5px' }}>
                    GPA: {edu.gpa}
                  </div>
                )}
                {edu.honors && edu.honors.length > 0 && (
                  <div style={{ fontSize: '14px', fontStyle: 'italic', color: '#4a5568', marginTop: '5px' }}>
                    Honors: {edu.honors.join(', ')}
                  </div>
                )}
              </CreativeCard>
            ))}
          </Section>
        )}

        {skills && skills.length > 0 && (
          <Section>
            <SectionTitle>Core Competencies</SectionTitle>
            <SkillsContainer>
              {skills.map((skill, index) => (
                <Skill key={index}>{skill}</Skill>
              ))}
            </SkillsContainer>
          </Section>
        )}

        {projects && projects.length > 0 && (
          <Section>
            <SectionTitle>Featured Projects</SectionTitle>
            {projects.map((project) => (
              <CreativeCard key={project.id}>
                <Company>{project.name}</Company>
                <Position>{project.technologies.join(', ')}</Position>
                <DateRange>
                  {project.startDate} - {project.endDate || 'Present'}
                </DateRange>
                <div style={{ fontSize: '14px', marginTop: '10px', color: '#4a5568' }}>
                  {project.description}
                </div>
                {project.link && (
                  <div style={{ fontSize: '14px', color: '#667eea', marginTop: '8px' }}>
                    <a href={project.link} target="_blank" rel="noopener noreferrer" style={{ color: '#667eea', textDecoration: 'none' }}>
                      View Project →
                    </a>
                  </div>
                )}
              </CreativeCard>
            ))}
          </Section>
        )}

        {achievements && achievements.length > 0 && (
          <Section>
            <SectionTitle>Notable Achievements</SectionTitle>
            <BulletList>
              {achievements.map((achievement, index) => (
                <li key={index}>{achievement}</li>
              ))}
            </BulletList>
          </Section>
        )}
      </ContentWrapper>
    </TemplateContainer>
  );
};

export default CreativeTemplate;