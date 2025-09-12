const express = require('express');
const router = express.Router();
const puppeteer = require('puppeteer');
const { PDFDocument, rgb } = require('pdf-lib');

// Export resume as PDF
router.post('/pdf', async (req, res) => {
  try {
    const { resumeData, template = 'classic', format = 'letter' } = req.body;
    
    if (!resumeData) {
      return res.status(400).json({ error: 'Resume data is required' });
    }
    
    // Generate HTML content for the resume
    const htmlContent = generateResumeHTML(resumeData, template);
    
    // Launch puppeteer to generate PDF
    const browser = await puppeteer.launch({
      headless: 'new',
      args: ['--no-sandbox', '--disable-setuid-sandbox']
    });
    
    const page = await browser.newPage();
    
    // Set page size based on format
    const pageFormat = format === 'a4' ? 'A4' : 'Letter';
    
    await page.setContent(htmlContent, { 
      waitUntil: 'networkidle0' 
    });
    
    const pdfBuffer = await page.pdf({
      format: pageFormat,
      margin: {
        top: '0.5in',
        right: '0.5in',
        bottom: '0.5in',
        left: '0.5in'
      },
      printBackground: true
    });
    
    await browser.close();
    
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename="resume-${template}.pdf"`);
    res.send(pdfBuffer);
    
  } catch (error) {
    console.error('PDF export error:', error);
    res.status(500).json({ 
      error: 'Failed to export PDF',
      message: error.message 
    });
  }
});

// Export resume as Markdown
router.post('/markdown', async (req, res) => {
  try {
    const { resumeData } = req.body;
    
    if (!resumeData) {
      return res.status(400).json({ error: 'Resume data is required' });
    }
    
    const markdown = generateMarkdown(resumeData);
    
    res.setHeader('Content-Type', 'text/markdown');
    res.setHeader('Content-Disposition', 'attachment; filename="resume.md"');
    res.send(markdown);
    
  } catch (error) {
    console.error('Markdown export error:', error);
    res.status(500).json({ 
      error: 'Failed to export Markdown',
      message: error.message 
    });
  }
});

function generateResumeHTML(resumeData, template) {
  const { personalInfo, experience, education, skills, projects, achievements } = resumeData;
  
  const baseStyles = `
    <style>
      @page { margin: 0.5in; }
      body { 
        font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
        line-height: 1.4;
        color: #333;
        margin: 0;
        padding: 0;
      }
      .header { margin-bottom: 20px; }
      .name { font-size: 28px; font-weight: 700; margin-bottom: 5px; }
      .contact { font-size: 14px; color: #666; margin-bottom: 10px; }
      .section { margin-bottom: 20px; }
      .section-title { 
        font-size: 16px; 
        font-weight: 600; 
        margin-bottom: 10px;
        text-transform: uppercase;
        border-bottom: 1px solid #ddd;
        padding-bottom: 2px;
      }
      .job { margin-bottom: 15px; }
      .job-header { display: flex; justify-content: space-between; margin-bottom: 5px; }
      .company { font-weight: 600; }
      .position { font-style: italic; }
      .date { color: #666; font-size: 14px; }
      .bullets { margin: 5px 0 0 20px; }
      .bullets li { margin-bottom: 3px; }
      .skills-list { display: flex; flex-wrap: wrap; gap: 8px; }
      .skill { 
        background: #f0f0f0; 
        padding: 4px 8px; 
        border-radius: 4px; 
        font-size: 14px; 
      }
    </style>
  `;
  
  let templateStyles = '';
  
  switch (template) {
    case 'modern':
      templateStyles = `
        <style>
          .name { color: #2563eb; }
          .section-title { color: #2563eb; border-bottom-color: #2563eb; }
          .skill { background: #dbeafe; color: #1d4ed8; }
        </style>
      `;
      break;
    case 'creative':
      templateStyles = `
        <style>
          .name { color: #7c3aed; background: linear-gradient(45deg, #7c3aed, #ec4899); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
          .section-title { color: #7c3aed; border-bottom: 2px solid #7c3aed; }
          .skill { background: #f3e8ff; color: #6b21a8; }
        </style>
      `;
      break;
    case 'compact':
      templateStyles = `
        <style>
          body { font-size: 12px; line-height: 1.3; }
          .name { font-size: 24px; }
          .section { margin-bottom: 15px; }
          .section-title { font-size: 14px; margin-bottom: 8px; }
        </style>
      `;
      break;
  }
  
  return `
    <!DOCTYPE html>
    <html>
    <head>
      ${baseStyles}
      ${templateStyles}
    </head>
    <body>
      <div class="header">
        <div class="name">${personalInfo.fullName}</div>
        <div class="contact">
          ${personalInfo.email} | ${personalInfo.phone} | ${personalInfo.address}
          ${personalInfo.linkedIn ? ` | ${personalInfo.linkedIn}` : ''}
          ${personalInfo.website ? ` | ${personalInfo.website}` : ''}
        </div>
        ${personalInfo.summary ? `<div class="summary">${personalInfo.summary}</div>` : ''}
      </div>
      
      ${experience.length > 0 ? `
        <div class="section">
          <div class="section-title">Experience</div>
          ${experience.map(job => `
            <div class="job">
              <div class="job-header">
                <div>
                  <div class="company">${job.company}</div>
                  <div class="position">${job.position}</div>
                </div>
                <div class="date">${job.startDate} - ${job.current ? 'Present' : job.endDate}</div>
              </div>
              <ul class="bullets">
                ${job.bullets.map(bullet => `<li>${bullet}</li>`).join('')}
              </ul>
            </div>
          `).join('')}
        </div>
      ` : ''}
      
      ${education.length > 0 ? `
        <div class="section">
          <div class="section-title">Education</div>
          ${education.map(edu => `
            <div class="job">
              <div class="job-header">
                <div>
                  <div class="company">${edu.institution}</div>
                  <div class="position">${edu.degree} in ${edu.field}</div>
                </div>
                <div class="date">${edu.startDate} - ${edu.endDate || 'Present'}</div>
              </div>
              ${edu.gpa ? `<div>GPA: ${edu.gpa}</div>` : ''}
              ${edu.honors && edu.honors.length > 0 ? `<div>Honors: ${edu.honors.join(', ')}</div>` : ''}
            </div>
          `).join('')}
        </div>
      ` : ''}
      
      ${skills.length > 0 ? `
        <div class="section">
          <div class="section-title">Skills</div>
          <div class="skills-list">
            ${skills.map(skill => `<span class="skill">${skill}</span>`).join('')}
          </div>
        </div>
      ` : ''}
      
      ${projects.length > 0 ? `
        <div class="section">
          <div class="section-title">Projects</div>
          ${projects.map(project => `
            <div class="job">
              <div class="job-header">
                <div>
                  <div class="company">${project.name}</div>
                  <div class="position">${project.technologies.join(', ')}</div>
                </div>
                <div class="date">${project.startDate} - ${project.endDate || 'Present'}</div>
              </div>
              <div>${project.description}</div>
              ${project.link ? `<div><a href="${project.link}">${project.link}</a></div>` : ''}
            </div>
          `).join('')}
        </div>
      ` : ''}
      
      ${achievements.length > 0 ? `
        <div class="section">
          <div class="section-title">Achievements</div>
          <ul class="bullets">
            ${achievements.map(achievement => `<li>${achievement}</li>`).join('')}
          </ul>
        </div>
      ` : ''}
    </body>
    </html>
  `;
}

function generateMarkdown(resumeData) {
  const { personalInfo, experience, education, skills, projects, achievements } = resumeData;
  
  let markdown = `# ${personalInfo.fullName}\n\n`;
  
  markdown += `**Contact:** ${personalInfo.email} | ${personalInfo.phone} | ${personalInfo.address}`;
  if (personalInfo.linkedIn) markdown += ` | [LinkedIn](${personalInfo.linkedIn})`;
  if (personalInfo.website) markdown += ` | [Website](${personalInfo.website})`;
  markdown += '\n\n';
  
  if (personalInfo.summary) {
    markdown += `## Summary\n\n${personalInfo.summary}\n\n`;
  }
  
  if (experience.length > 0) {
    markdown += '## Experience\n\n';
    experience.forEach(job => {
      markdown += `### ${job.position} at ${job.company}\n`;
      markdown += `*${job.startDate} - ${job.current ? 'Present' : job.endDate}*\n\n`;
      job.bullets.forEach(bullet => {
        markdown += `- ${bullet}\n`;
      });
      markdown += '\n';
    });
  }
  
  if (education.length > 0) {
    markdown += '## Education\n\n';
    education.forEach(edu => {
      markdown += `### ${edu.degree} in ${edu.field}\n`;
      markdown += `**${edu.institution}** | *${edu.startDate} - ${edu.endDate || 'Present'}*\n`;
      if (edu.gpa) markdown += `GPA: ${edu.gpa}\n`;
      if (edu.honors && edu.honors.length > 0) markdown += `Honors: ${edu.honors.join(', ')}\n`;
      markdown += '\n';
    });
  }
  
  if (skills.length > 0) {
    markdown += '## Skills\n\n';
    markdown += skills.join(' • ') + '\n\n';
  }
  
  if (projects.length > 0) {
    markdown += '## Projects\n\n';
    projects.forEach(project => {
      markdown += `### ${project.name}\n`;
      markdown += `*${project.technologies.join(', ')}*\n\n`;
      markdown += `${project.description}\n`;
      if (project.link) markdown += `[Project Link](${project.link})\n`;
      markdown += '\n';
    });
  }
  
  if (achievements.length > 0) {
    markdown += '## Achievements\n\n';
    achievements.forEach(achievement => {
      markdown += `- ${achievement}\n`;
    });
  }
  
  return markdown;
}

module.exports = router;