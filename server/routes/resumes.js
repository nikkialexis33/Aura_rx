const express = require('express');
const router = express.Router();
const { v4: uuidv4 } = require('uuid');
const db = require('../config/database');

// Get all resumes for a user
router.get('/', (req, res) => {
  const userId = req.query.userId || 'default-user';
  
  db.all(
    'SELECT * FROM resumes WHERE userId = ? ORDER BY updatedAt DESC',
    [userId],
    (err, rows) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      
      const resumes = rows.map(row => ({
        ...row,
        personalInfo: JSON.parse(row.personalInfo),
        experience: JSON.parse(row.experience),
        education: JSON.parse(row.education),
        skills: JSON.parse(row.skills),
        projects: JSON.parse(row.projects),
        achievements: JSON.parse(row.achievements),
        isPublic: Boolean(row.isPublic)
      }));
      
      res.json(resumes);
    }
  );
});

// Get a specific resume
router.get('/:id', (req, res) => {
  const { id } = req.params;
  
  db.get(
    'SELECT * FROM resumes WHERE id = ?',
    [id],
    (err, row) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      if (!row) {
        return res.status(404).json({ error: 'Resume not found' });
      }
      
      const resume = {
        ...row,
        personalInfo: JSON.parse(row.personalInfo),
        experience: JSON.parse(row.experience),
        education: JSON.parse(row.education),
        skills: JSON.parse(row.skills),
        projects: JSON.parse(row.projects),
        achievements: JSON.parse(row.achievements),
        isPublic: Boolean(row.isPublic)
      };
      
      res.json(resume);
    }
  );
});

// Create a new resume
router.post('/', (req, res) => {
  const {
    userId = 'default-user',
    title,
    currentTemplate = 'classic',
    personalInfo,
    experience = [],
    education = [],
    skills = [],
    projects = [],
    achievements = []
  } = req.body;
  
  const id = uuidv4();
  const now = new Date().toISOString();
  
  db.run(
    `INSERT INTO resumes (
      id, userId, title, currentTemplate, personalInfo, experience, 
      education, skills, projects, achievements, createdAt, updatedAt
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      id, userId, title, currentTemplate,
      JSON.stringify(personalInfo),
      JSON.stringify(experience),
      JSON.stringify(education),
      JSON.stringify(skills),
      JSON.stringify(projects),
      JSON.stringify(achievements),
      now, now
    ],
    function(err) {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      
      // Create initial version
      const versionId = uuidv4();
      const resumeData = {
        id, userId, title, currentTemplate, personalInfo,
        experience, education, skills, projects, achievements
      };
      
      db.run(
        'INSERT INTO resume_versions (id, resumeId, versionNumber, data, changeDescription) VALUES (?, ?, ?, ?, ?)',
        [versionId, id, 1, JSON.stringify(resumeData), 'Initial version'],
        (versionErr) => {
          if (versionErr) {
            console.error('Failed to create initial version:', versionErr);
          }
        }
      );
      
      res.status(201).json({ id, message: 'Resume created successfully' });
    }
  );
});

// Update a resume
router.put('/:id', (req, res) => {
  const { id } = req.params;
  const {
    title,
    currentTemplate,
    personalInfo,
    experience,
    education,
    skills,
    projects,
    achievements,
    changeDescription = 'Updated resume'
  } = req.body;
  
  const now = new Date().toISOString();
  
  db.run(
    `UPDATE resumes SET 
      title = ?, currentTemplate = ?, personalInfo = ?, experience = ?, 
      education = ?, skills = ?, projects = ?, achievements = ?, updatedAt = ?
    WHERE id = ?`,
    [
      title, currentTemplate,
      JSON.stringify(personalInfo),
      JSON.stringify(experience),
      JSON.stringify(education),
      JSON.stringify(skills),
      JSON.stringify(projects),
      JSON.stringify(achievements),
      now, id
    ],
    function(err) {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      
      if (this.changes === 0) {
        return res.status(404).json({ error: 'Resume not found' });
      }
      
      // Create new version
      db.get(
        'SELECT MAX(versionNumber) as maxVersion FROM resume_versions WHERE resumeId = ?',
        [id],
        (versionErr, versionRow) => {
          if (!versionErr) {
            const nextVersion = (versionRow?.maxVersion || 0) + 1;
            const versionId = uuidv4();
            const resumeData = {
              id, title, currentTemplate, personalInfo,
              experience, education, skills, projects, achievements
            };
            
            db.run(
              'INSERT INTO resume_versions (id, resumeId, versionNumber, data, changeDescription) VALUES (?, ?, ?, ?, ?)',
              [versionId, id, nextVersion, JSON.stringify(resumeData), changeDescription],
              (newVersionErr) => {
                if (newVersionErr) {
                  console.error('Failed to create version:', newVersionErr);
                }
              }
            );
          }
        }
      );
      
      res.json({ message: 'Resume updated successfully' });
    }
  );
});

// Delete a resume
router.delete('/:id', (req, res) => {
  const { id } = req.params;
  
  db.run('DELETE FROM resumes WHERE id = ?', [id], function(err) {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    
    if (this.changes === 0) {
      return res.status(404).json({ error: 'Resume not found' });
    }
    
    res.json({ message: 'Resume deleted successfully' });
  });
});

// Get resume versions
router.get('/:id/versions', (req, res) => {
  const { id } = req.params;
  
  db.all(
    'SELECT * FROM resume_versions WHERE resumeId = ? ORDER BY versionNumber DESC',
    [id],
    (err, rows) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      
      const versions = rows.map(row => ({
        ...row,
        data: JSON.parse(row.data)
      }));
      
      res.json(versions);
    }
  );
});

// Create shareable link
router.post('/:id/share', (req, res) => {
  const { id } = req.params;
  const shareId = uuidv4();
  
  db.run(
    'UPDATE resumes SET isPublic = 1, shareId = ? WHERE id = ?',
    [shareId, id],
    function(err) {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      
      if (this.changes === 0) {
        return res.status(404).json({ error: 'Resume not found' });
      }
      
      res.json({ shareId, shareUrl: `/share/${shareId}` });
    }
  );
});

// Get shared resume
router.get('/share/:shareId', (req, res) => {
  const { shareId } = req.params;
  
  db.get(
    'SELECT * FROM resumes WHERE shareId = ? AND isPublic = 1',
    [shareId],
    (err, row) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      if (!row) {
        return res.status(404).json({ error: 'Shared resume not found' });
      }
      
      const resume = {
        ...row,
        personalInfo: JSON.parse(row.personalInfo),
        experience: JSON.parse(row.experience),
        education: JSON.parse(row.education),
        skills: JSON.parse(row.skills),
        projects: JSON.parse(row.projects),
        achievements: JSON.parse(row.achievements),
        isPublic: Boolean(row.isPublic)
      };
      
      res.json(resume);
    }
  );
});

module.exports = router;