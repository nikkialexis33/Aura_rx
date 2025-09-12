import React from 'react';
import styled from 'styled-components';

const TemplateContainer = styled.div`
  background: white;
  max-width: 8.5in;
  margin: 0 auto;
  padding: 0.5in;
  min-height: 11in;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  line-height: 1.5;
  color: #2d3748;
  
  @media print {
    box-shadow: none;
    margin: 0;
  }
`;

const Header = styled.div`
  display: flex;
  align-items: center;
  margin-bottom: 30px;
  padding-bottom: 20px;
  border-bottom: 3px solid #2563eb;
`;

const ProfileSection = styled.div`
  flex: 1;
`;

const Name = styled.h1`
  font-size: 32px;
  font-weight: 300;
  margin: 0 0 8px 0;
  color: #1a202c;
  letter-spacing: -0.5px;
`;

const ContactInfo = styled.div`
  font-size: 14px;
  color: #4a5568;
  margin-bottom: 12px;
  
  div {
    margin-bottom: 3px;
  }
`;

const Summary = styled.p`
  font-size: 15px;
  color: #2d3748;
  margin: 0;
  line-height: 1.6;
  font-weight: 400;
`;

const MainContent = styled.div`
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 30px;
  
  @media print {
    gap: 25px;
  }
`;

const LeftColumn = styled.div``;
const RightColumn = styled.div``;

const Section = styled.div`
  margin-bottom: 25px;
`;

const SectionTitle = styled.h2`
  font-size: 18px;
  font-weight: 600;
  color: #2563eb;
  margin: 0 0 15px 0;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  position: relative;
  
  &::after {
    content: '';
    position: absolute;
    bottom: -3px;
    left: 0;
    width: 40px;
    height: 2px;
    background: #2563eb;
  }
`;

const ExperienceItem = styled.div`
  margin-bottom: 20px;
  border-left: 2px solid #e2e8f0;
  padding-left: 20px;
  position: relative;
  
  &::before {
    content: '';
    position: absolute;
    left: -5px;
    top: 5px;
    width: 8px;
    height: 8px;
    background: #2563eb;
    border-radius: 50%;
  }
`;

const JobHeader = styled.div`
  margin-bottom: 8px;
`;

const Company = styled.div`
  font-size: 16px;
  font-weight: 600;
  color: #1a202c;
  margin-bottom: 2px;
`;

const Position = styled.div`
  font-size: 14px;
  color: #2563eb;
  font-weight: 500;
  margin-bottom: 2px;
`;

const DateRange = styled.div`
  font-size: 13px;
  color: #718096;
  font-weight: 400;
`;

const Location = styled.div`
  font-size: 13px;
  color: #718096;
  font-style: italic;
`;

const BulletList = styled.ul`
  margin: 8px 0 0 0;
  padding-left: 18px;
  
  li {
    margin-bottom: 5px;
    font-size: 14px;
    line-height: 1.5;
    color: #4a5568;
  }
`;

const SidebarSection = styled.div`
  margin-bottom: 20px;
  padding: 15px;
  background: #f8fafc;
  border-radius: 8px;
  border-left: 4px solid #2563eb;
`;

const SidebarTitle = styled.h3`
  font-size: 14px;
  font-weight: 600;
  color: #2563eb;
  margin: 0 0 10px 0;
  text-transform: uppercase;
  letter-spacing: 0.5px;
`;

const SkillsContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

const SkillItem = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 13px;
`;

const SkillName = styled.span`
  color: #2d3748;
  font-weight: 500;
`;

const SkillLevel = styled.div`
  width: 60px;
  height: 4px;
  background: #e2e8f0;
  border-radius: 2px;
  overflow: hidden;
  
  &::after {
    content: '';
    display: block;
    height: 100%;
    width: ${props => props.level || 80}%;
    background: linear-gradient(90deg, #2563eb, #3b82f6);
    border-radius: 2px;
  }
`;

const ContactItem = styled.div`
  display: flex;
  align-items: center;
  margin-bottom: 8px;
  font-size: 13px;
  color: #4a5568;
`;

const EducationItem = styled.div`
  margin-bottom: 12px;
`;

const Degree = styled.div`
  font-size: 13px;
  font-weight: 600;
  color: #1a202c;
`;

const Institution = styled.div`
  font-size: 12px;
  color: #2563eb;
  margin-bottom: 2px;
`;

const EducationDate = styled.div`
  font-size: 11px;
  color: #718096;
`;

const ModernTemplate = ({ resumeData }) => {
  const { personalInfo, experience, education, skills, projects, achievements } = resumeData;

  return (
    <TemplateContainer role="main" aria-label="Resume content">
      <Header>
        <ProfileSection>
          <Name>{personalInfo.fullName}</Name>
          <ContactInfo>
            <div>{personalInfo.email}</div>
            <div>{personalInfo.phone}</div>
            <div>{personalInfo.address}</div>
            {personalInfo.linkedIn && <div>{personalInfo.linkedIn}</div>}
            {personalInfo.website && <div>{personalInfo.website}</div>}
          </ContactInfo>
          {personalInfo.summary && (
            <Summary>{personalInfo.summary}</Summary>
          )}
        </ProfileSection>
      </Header>

      <MainContent>
        <LeftColumn>
          {experience && experience.length > 0 && (
            <Section>
              <SectionTitle>Professional Experience</SectionTitle>
              {experience.map((job) => (
                <ExperienceItem key={job.id}>
                  <JobHeader>
                    <Company>{job.company}</Company>
                    <Position>{job.position}</Position>
                    <DateRange>
                      {job.startDate} - {job.current ? 'Present' : job.endDate}
                    </DateRange>
                    {job.location && <Location>{job.location}</Location>}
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

          {projects && projects.length > 0 && (
            <Section>
              <SectionTitle>Key Projects</SectionTitle>
              {projects.map((project) => (
                <ExperienceItem key={project.id}>
                  <JobHeader>
                    <Company>{project.name}</Company>
                    <Position>{project.technologies.join(', ')}</Position>
                    <DateRange>
                      {project.startDate} - {project.endDate || 'Present'}
                    </DateRange>
                  </JobHeader>
                  <div style={{ fontSize: '14px', marginBottom: '8px', color: '#4a5568' }}>
                    {project.description}
                  </div>
                  {project.link && (
                    <div style={{ fontSize: '13px', color: '#2563eb' }}>
                      <a href={project.link} target="_blank" rel="noopener noreferrer" style={{ color: '#2563eb', textDecoration: 'none' }}>
                        View Project
                      </a>
                    </div>
                  )}
                </ExperienceItem>
              ))}
            </Section>
          )}
        </LeftColumn>

        <RightColumn>
          {skills && skills.length > 0 && (
            <SidebarSection>
              <SidebarTitle>Technical Skills</SidebarTitle>
              <SkillsContainer>
                {skills.slice(0, 8).map((skill, index) => (
                  <SkillItem key={index}>
                    <SkillName>{skill}</SkillName>
                    <SkillLevel level={85 + (index % 3) * 5} />
                  </SkillItem>
                ))}
              </SkillsContainer>
            </SidebarSection>
          )}

          {education && education.length > 0 && (
            <SidebarSection>
              <SidebarTitle>Education</SidebarTitle>
              {education.map((edu) => (
                <EducationItem key={edu.id}>
                  <Degree>{edu.degree} in {edu.field}</Degree>
                  <Institution>{edu.institution}</Institution>
                  <EducationDate>
                    {edu.startDate} - {edu.endDate || 'Present'}
                  </EducationDate>
                  {edu.gpa && (
                    <div style={{ fontSize: '11px', color: '#718096', marginTop: '2px' }}>
                      GPA: {edu.gpa}
                    </div>
                  )}
                </EducationItem>
              ))}
            </SidebarSection>
          )}

          {achievements && achievements.length > 0 && (
            <SidebarSection>
              <SidebarTitle>Achievements</SidebarTitle>
              <ul style={{ margin: 0, paddingLeft: '15px' }}>
                {achievements.slice(0, 4).map((achievement, index) => (
                  <li key={index} style={{ fontSize: '12px', marginBottom: '6px', color: '#4a5568', lineHeight: '1.4' }}>
                    {achievement}
                  </li>
                ))}
              </ul>
            </SidebarSection>
          )}

          {/* Additional skills that didn't fit in the main skills section */}
          {skills && skills.length > 8 && (
            <SidebarSection>
              <SidebarTitle>Additional Skills</SidebarTitle>
              <div style={{ fontSize: '12px', color: '#4a5568', lineHeight: '1.5' }}>
                {skills.slice(8).join(' • ')}
              </div>
            </SidebarSection>
          )}
        </RightColumn>
      </MainContent>
    </TemplateContainer>
  );
};

export default ModernTemplate;