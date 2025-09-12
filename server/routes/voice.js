const express = require('express');
const router = express.Router();
const multer = require('multer');

// Configure multer for file uploads
const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 10 * 1024 * 1024 // 10MB limit
  },
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('audio/')) {
      cb(null, true);
    } else {
      cb(new Error('Only audio files are allowed'));
    }
  }
});

// STT fallback endpoint for when Web Speech API isn't available
router.post('/stt-fallback', upload.single('audio'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'Audio file is required' });
    }
    
    // For now, return a mock response since we don't have a real STT service
    // In production, this would integrate with a service like OpenAI Whisper
    const mockTranscription = "This is a mock transcription of the audio file.";
    
    res.json({
      transcription: mockTranscription,
      confidence: 0.95,
      language: 'en-US'
    });
  } catch (error) {
    console.error('STT fallback error:', error);
    res.status(500).json({ 
      error: 'Failed to process audio',
      message: error.message 
    });
  }
});

// Voice command processing
router.post('/process-command', async (req, res) => {
  try {
    const { command, context } = req.body;
    
    if (!command) {
      return res.status(400).json({ error: 'Voice command is required' });
    }
    
    // Parse voice commands and return appropriate actions
    const normalizedCommand = command.toLowerCase().trim();
    
    let action = null;
    let params = {};
    
    if (normalizedCommand.includes('add bullet') || normalizedCommand.includes('new bullet')) {
      action = 'add_bullet';
      params.section = 'experience';
    } else if (normalizedCommand.includes('rewrite') || normalizedCommand.includes('improve')) {
      action = 'rewrite_content';
      params.type = 'bullet';
    } else if (normalizedCommand.includes('switch template') || normalizedCommand.includes('change template')) {
      action = 'change_template';
      if (normalizedCommand.includes('classic')) params.template = 'classic';
      else if (normalizedCommand.includes('modern')) params.template = 'modern';
      else if (normalizedCommand.includes('creative')) params.template = 'creative';
      else if (normalizedCommand.includes('compact')) params.template = 'compact';
    } else if (normalizedCommand.includes('save') || normalizedCommand.includes('update')) {
      action = 'save_resume';
    } else if (normalizedCommand.includes('export') || normalizedCommand.includes('download')) {
      action = 'export_resume';
      params.format = 'pdf';
    } else if (normalizedCommand.includes('feedback') || normalizedCommand.includes('review')) {
      action = 'get_feedback';
    }
    
    res.json({
      command: command,
      action: action,
      params: params,
      recognized: action !== null
    });
  } catch (error) {
    console.error('Command processing error:', error);
    res.status(500).json({ 
      error: 'Failed to process voice command',
      message: error.message 
    });
  }
});

// Get voice coaching for specific content
router.post('/coaching', async (req, res) => {
  try {
    const { content, type = 'general' } = req.body;
    
    if (!content) {
      return res.status(400).json({ error: 'Content is required' });
    }
    
    // Mock voice coaching response
    const coaching = {
      tips: [
        "Speak clearly and at a moderate pace",
        "Emphasize key achievements and numbers",
        "Use confident tone when describing accomplishments"
      ],
      practicePoints: [
        "Practice pronouncing technical terms",
        "Work on smooth transitions between bullet points",
        "Focus on conveying enthusiasm for your work"
      ],
      tone: "confident and professional",
      estimatedDuration: "2-3 minutes"
    };
    
    res.json(coaching);
  } catch (error) {
    console.error('Voice coaching error:', error);
    res.status(500).json({ 
      error: 'Failed to get voice coaching',
      message: error.message 
    });
  }
});

module.exports = router;