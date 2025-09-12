import React from 'react';
import styled from 'styled-components';

const TemplateContainer = styled.div`
  background: white;
  max-width: 8.5in;
  margin: 0 auto;
  padding: 0.5in;
  min-height: 11in;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
  font-family: 'Georgia', serif;
  line-height: 1.4;
  color: #333;
  
  @media print {
    box-shadow: none;
    margin: 0;
  }
`;

const Header = styled.div`
  text-align: center;
  margin-bottom: 30px;
  border-bottom: 2px solid #333;
  padding-bottom: 20px;
`;

const Name = styled.h1`
  font-size: 32px;
  font-weight: 700;
  margin: 0 0 10px 0;
  color: #1a202c;
  letter-spacing: 1px;
`;

const ContactInfo = styled.div`
  font-size: 14px;
  color: #4a5568;
  margin-bottom: 15px;
  
  span {
    margin: 0 10px;
  }
`;

const Summary = styled.p`
  font-size: 16px;
  font-style: italic;
  color: #2d3748;
  max-width: 600px;
  margin: 0 auto;
`;

const Section = styled.div`
  margin-bottom: 25px;
`;

const SectionTitle = styled.h2`
  font-size: 18px;
  font-weight: 600;
  color: #1a202c;
  text-transform: uppercase;
  letter-spacing: 1px;
  margin-bottom: 15px;
  border-bottom: 1px solid #e2e8f0;
  padding-bottom: 5px;
`;

const ExperienceItem = styled.div`
  margin-bottom: 20px;
`;

const JobHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 8px;
`;

const JobInfo = styled.div`
  flex: 1;
`;

const Company = styled.div`
  font-size: 16px;
  font-weight: 600;
  color: #1a202c;
`;

const Position = styled.div`
  font-size: 14px;
  font-style: italic;
  color: #4a5568;
`;

const DateRange = styled.div`
  font-size: 14px;
  color: #718096;
  white-space: nowrap;
`;

const BulletList = styled.ul`
  margin: 8px 0 0 20px;
  
  li {
    margin-bottom: 4px;
    font-size: 14px;
    line-height: 1.5;
  }
`;

const SkillsContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`;

const Skill = styled.span`
  background: #f7fafc;
  color: #2d3748;
  padding: 6px 12px;
  border-radius: 4px;
  font-size: 14px;
  border: 1px solid #e2e8f0;
`;

const ClassicTemplate = ({ resumeData }) => {
  const { personalInfo, experience, education, skills, projects, achievements } = resumeData;

  return (
    <TemplateContainer role="main" aria-label="Resume content">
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
          <SectionTitle>Professional Experience</SectionTitle>
          {experience.map((job) => (
            <ExperienceItem key={job.id}>
              <JobHeader>
                <JobInfo>
                  <Company>{job.company}</Company>
                  <Position>{job.position}</Position>
                </JobInfo>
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
          <SectionTitle>Education</SectionTitle>
          {education.map((edu) => (
            <ExperienceItem key={edu.id}>
              <JobHeader>
                <JobInfo>
                  <Company>{edu.institution}</Company>
                  <Position>{edu.degree} in {edu.field}</Position>
                  {edu.gpa && <div style={{ fontSize: '14px', color: '#718096' }}>GPA: {edu.gpa}</div>}
                </JobInfo>
                <DateRange>
                  {edu.startDate} - {edu.endDate || 'Present'}
                </DateRange>
              </JobHeader>
              {edu.honors && edu.honors.length > 0 && (
                <div style={{ fontSize: '14px', fontStyle: 'italic', color: '#4a5568' }}>
                  Honors: {edu.honors.join(', ')}
                </div>
              )}
            </ExperienceItem>
          ))}
        </Section>
      )}

      {skills && skills.length > 0 && (
        <Section>
          <SectionTitle>Technical Skills</SectionTitle>
          <SkillsContainer>
            {skills.map((skill, index) => (
              <Skill key={index}>{skill}</Skill>
            ))}
          </SkillsContainer>
        </Section>
      )}

      {projects && projects.length > 0 && (
        <Section>
          <SectionTitle>Projects</SectionTitle>
          {projects.map((project) => (
            <ExperienceItem key={project.id}>
              <JobHeader>
                <JobInfo>
                  <Company>{project.name}</Company>
                  <Position>{project.technologies.join(', ')}</Position>
                </JobInfo>
                <DateRange>
                  {project.startDate} - {project.endDate || 'Present'}
                </DateRange>
              </JobHeader>
              <div style={{ fontSize: '14px', marginBottom: '8px' }}>
                {project.description}
              </div>
              {project.link && (
                <div style={{ fontSize: '14px', color: '#4299e1' }}>
                  <a href={project.link} target="_blank" rel="noopener noreferrer">
                    {project.link}
                  </a>
                </div>
              )}
            </ExperienceItem>
          ))}
        </Section>
      )}

      {achievements && achievements.length > 0 && (
        <Section>
          <SectionTitle>Achievements</SectionTitle>
          <BulletList>
            {achievements.map((achievement, index) => (
              <li key={index}>{achievement}</li>
            ))}
          </BulletList>
        </Section>
      )}
    </TemplateContainer>
  );
};

export default ClassicTemplate;