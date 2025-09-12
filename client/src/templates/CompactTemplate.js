import React from 'react';
import styled from 'styled-components';

const TemplateContainer = styled.div`
  background: white;
  max-width: 8.5in;
  margin: 0 auto;
  padding: 0.5in;
  min-height: 11in;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
  font-family: 'Helvetica Neue', Arial, sans-serif;
  line-height: 1.3;
  color: #2d3748;
  font-size: 11px;
  
  @media print {
    box-shadow: none;
    margin: 0;
  }
`;

const Header = styled.div`
  margin-bottom: 20px;
  padding-bottom: 15px;
  border-bottom: 1px solid #e2e8f0;
`;

const Name = styled.h1`
  font-size: 24px;
  font-weight: 700;
  margin: 0 0 5px 0;
  color: #1a202c;
`;

const ContactInfo = styled.div`
  font-size: 10px;
  color: #4a5568;
  margin-bottom: 8px;
  
  span {
    margin-right: 8px;
  }
`;

const Summary = styled.p`
  font-size: 11px;
  color: #2d3748;
  margin: 0;
  line-height: 1.4;
`;

const Section = styled.div`
  margin-bottom: 15px;
`;

const SectionTitle = styled.h2`
  font-size: 12px;
  font-weight: 600;
  color: #1a202c;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  margin: 0 0 8px 0;
  border-bottom: 0.5px solid #cbd5e0;
  padding-bottom: 2px;
`;

const ExperienceItem = styled.div`
  margin-bottom: 12px;
`;

const JobHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 4px;
`;

const JobInfo = styled.div`
  flex: 1;
`;

const Company = styled.div`
  font-size: 12px;
  font-weight: 600;
  color: #1a202c;
`;

const Position = styled.div`
  font-size: 11px;
  font-style: italic;
  color: #4a5568;
`;

const DateRange = styled.div`
  font-size: 10px;
  color: #718096;
  white-space: nowrap;
`;

const BulletList = styled.ul`
  margin: 4px 0 0 15px;
  
  li {
    margin-bottom: 2px;
    font-size: 10px;
    line-height: 1.4;
  }
`;

const SkillsContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
`;

const Skill = styled.span`
  background: #f7fafc;
  color: #2d3748;
  padding: 3px 6px;
  border-radius: 3px;
  font-size: 10px;
  border: 0.5px solid #e2e8f0;
`;

const TwoColumnLayout = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
  
  @media print {
    gap: 15px;
  }
`;

const LeftColumn = styled.div``;
const RightColumn = styled.div``;

const CompactTemplate = ({ resumeData }) => {
  const { personalInfo, experience, education, skills, projects, achievements } = resumeData;

  // Split sections into two columns for better space utilization
  const leftSections = [experience, projects];
  const rightSections = [education, skills, achievements];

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

      <TwoColumnLayout>
        <LeftColumn>
          {experience && experience.length > 0 && (
            <Section>
              <SectionTitle>Experience</SectionTitle>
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
                      {job.bullets.slice(0, 3).map((bullet, index) => (
                        <li key={index}>{bullet}</li>
                      ))}
                    </BulletList>
                  )}
                </ExperienceItem>
              ))}
            </Section>
          )}

          {projects && projects.length > 0 && (
            <Section>
              <SectionTitle>Projects</SectionTitle>
              {projects.slice(0, 2).map((project) => (
                <ExperienceItem key={project.id}>
                  <JobHeader>
                    <JobInfo>
                      <Company>{project.name}</Company>
                      <Position>{project.technologies.slice(0, 3).join(', ')}</Position>
                    </JobInfo>
                    <DateRange>
                      {project.startDate} - {project.endDate || 'Present'}
                    </DateRange>
                  </JobHeader>
                  <div style={{ fontSize: '10px', marginBottom: '4px' }}>
                    {project.description.length > 100 
                      ? `${project.description.substring(0, 100)}...` 
                      : project.description}
                  </div>
                </ExperienceItem>
              ))}
            </Section>
          )}
        </LeftColumn>

        <RightColumn>
          {education && education.length > 0 && (
            <Section>
              <SectionTitle>Education</SectionTitle>
              {education.map((edu) => (
                <ExperienceItem key={edu.id}>
                  <JobHeader>
                    <JobInfo>
                      <Company>{edu.institution}</Company>
                      <Position>{edu.degree} in {edu.field}</Position>
                      {edu.gpa && <div style={{ fontSize: '10px', color: '#718096' }}>GPA: {edu.gpa}</div>}
                    </JobInfo>
                    <DateRange>
                      {edu.startDate} - {edu.endDate || 'Present'}
                    </DateRange>
                  </JobHeader>
                </ExperienceItem>
              ))}
            </Section>
          )}

          {skills && skills.length > 0 && (
            <Section>
              <SectionTitle>Skills</SectionTitle>
              <SkillsContainer>
                {skills.slice(0, 12).map((skill, index) => (
                  <Skill key={index}>{skill}</Skill>
                ))}
              </SkillsContainer>
            </Section>
          )}

          {achievements && achievements.length > 0 && (
            <Section>
              <SectionTitle>Achievements</SectionTitle>
              <BulletList>
                {achievements.slice(0, 4).map((achievement, index) => (
                  <li key={index}>{achievement}</li>
                ))}
              </BulletList>
            </Section>
          )}
        </RightColumn>
      </TwoColumnLayout>
    </TemplateContainer>
  );
};

export default CompactTemplate;