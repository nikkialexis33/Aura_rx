const express = require('express');
const router = express.Router();
const resumeAI = require('../utils/resumeAI');

// Evaluate resume with AI feedback
router.post('/evaluate', async (req, res) => {
  try {
    const { resumeData } = req.body;
    
    if (!resumeData) {
      return res.status(400).json({ error: 'Resume data is required' });
    }
    
    const feedback = await resumeAI.evaluateResume(resumeData);
    res.json(feedback);
  } catch (error) {
    console.error('AI evaluation error:', error);
    res.status(500).json({ 
      error: 'Failed to evaluate resume',
      message: error.message 
    });
  }
});

// Rewrite a bullet point
router.post('/rewrite-bullet', async (req, res) => {
  try {
    const { bullet, context } = req.body;
    
    if (!bullet) {
      return res.status(400).json({ error: 'Bullet point is required' });
    }
    
    const result = await resumeAI.rewriteBullet(bullet, context);
    res.json({
      original: bullet,
      ...result
    });
  } catch (error) {
    console.error('Bullet rewrite error:', error);
    res.status(500).json({ 
      error: 'Failed to rewrite bullet point',
      message: error.message 
    });
  }
});

// Rewrite a field or section
router.post('/rewrite-field', async (req, res) => {
  try {
    const { field, content, tone = 'professional' } = req.body;
    
    if (!field || !content) {
      return res.status(400).json({ error: 'Field and content are required' });
    }
    
    const result = await resumeAI.rewriteField(field, content, tone);
    res.json({
      original: content,
      field,
      tone,
      ...result
    });
  } catch (error) {
    console.error('Field rewrite error:', error);
    res.status(500).json({ 
      error: 'Failed to rewrite field',
      message: error.message 
    });
  }
});

// Get voice coaching feedback
router.post('/voice-coach', async (req, res) => {
  try {
    const { section, content } = req.body;
    
    if (!section || !content) {
      return res.status(400).json({ error: 'Section and content are required' });
    }
    
    const coaching = await resumeAI.generateVoiceCoachFeedback(section, content);
    res.json(coaching);
  } catch (error) {
    console.error('Voice coaching error:', error);
    res.status(500).json({ 
      error: 'Failed to generate voice coaching',
      message: error.message 
    });
  }
});

module.exports = router;