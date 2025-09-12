const OpenAI = require('openai');

class ResumeAI {
  constructor() {
    this.openai = null;
  }

  getClient() {
    if (!this.openai && process.env.OPENAI_API_KEY) {
      this.openai = new OpenAI({
        apiKey: process.env.OPENAI_API_KEY,
      });
    }
    return this.openai;
  }

  async evaluateResume(resumeData) {
    const client = this.getClient();
    if (!client) {
      throw new Error('OpenAI API key not configured');
    }

    try {
      const prompt = `Please evaluate this resume and provide detailed feedback:

${JSON.stringify(resumeData, null, 2)}

Provide feedback in this JSON format:
{
  "overall": {
    "score": 85,
    "summary": "Strong technical resume with good experience...",
    "improvements": ["Add quantified achievements", "Improve summary section"]
  },
  "sections": {
    "summary": {
      "score": 75,
      "feedback": "Good overview but could be more compelling",
      "suggestions": ["Add specific metrics", "Highlight unique value proposition"]
    },
    "experience": {
      "score": 90,
      "feedback": "Excellent work experience with relevant roles",
      "suggestions": ["Add more quantified results", "Use stronger action verbs"]
    }
  }
}`;

      const response = await client.chat.completions.create({
        model: "gpt-3.5-turbo",
        messages: [
          {
            role: "system",
            content: "You are an expert resume reviewer and career coach. Provide constructive, actionable feedback focused on ATS optimization and industry best practices."
          },
          {
            role: "user",
            content: prompt
          }
        ],
        temperature: 0.7,
        max_tokens: 1500
      });

      return JSON.parse(response.choices[0].message.content);
    } catch (error) {
      console.error('AI evaluation error:', error);
      throw new Error('Failed to evaluate resume');
    }
  }

  async rewriteBullet(bullet, context = '') {
    const client = this.getClient();
    if (!client) {
      throw new Error('OpenAI API key not configured');
    }

    try {
      const prompt = `Rewrite this resume bullet point to be more impactful and ATS-friendly:

Original: "${bullet}"
Context: ${context}

Make it:
- Action-oriented with strong verbs
- Quantified with specific metrics when possible
- ATS-optimized with relevant keywords
- Concise but compelling

Provide response in JSON format:
{
  "rewritten": "Enhanced system performance by implementing...",
  "explanation": "Changed passive voice to active, added specific metrics..."
}`;

      const response = await client.chat.completions.create({
        model: "gpt-3.5-turbo",
        messages: [
          {
            role: "system",
            content: "You are an expert resume writer specializing in creating impactful, ATS-optimized bullet points."
          },
          {
            role: "user",
            content: prompt
          }
        ],
        temperature: 0.7,
        max_tokens: 300
      });

      return JSON.parse(response.choices[0].message.content);
    } catch (error) {
      console.error('Bullet rewrite error:', error);
      throw new Error('Failed to rewrite bullet point');
    }
  }

  async rewriteField(field, content, tone = 'professional') {
    const client = this.getClient();
    if (!client) {
      throw new Error('OpenAI API key not configured');
    }

    try {
      const prompt = `Rewrite this resume ${field} with a ${tone} tone:

Original: "${content}"

Make it:
- Engaging and professional
- ATS-optimized
- Appropriate for the ${tone} tone
- Clear and concise

Provide response in JSON format:
{
  "rewritten": "Dynamic software engineer with 5+ years...",
  "explanation": "Enhanced with specific metrics and stronger language..."
}`;

      const response = await client.chat.completions.create({
        model: "gpt-3.5-turbo",
        messages: [
          {
            role: "system",
            content: "You are an expert resume writer and career coach."
          },
          {
            role: "user",
            content: prompt
          }
        ],
        temperature: 0.7,
        max_tokens: 400
      });

      return JSON.parse(response.choices[0].message.content);
    } catch (error) {
      console.error('Field rewrite error:', error);
      throw new Error('Failed to rewrite field');
    }
  }

  async generateVoiceCoachFeedback(section, content) {
    const client = this.getClient();
    if (!client) {
      // Return mock data if no API key
      return {
        tips: [
          "Speak clearly and at a moderate pace",
          "Emphasize key achievements with confident tone",
          "Practice technical terms beforehand",
          "Use active voice when describing accomplishments"
        ],
        practicePoints: [
          "Work on smooth transitions between sections",
          "Practice pronouncing company and technology names",
          "Focus on conveying enthusiasm for your work",
          "Prepare elevator pitch from your summary"
        ],
        tone: "confident and professional"
      };
    }

    try {
      const prompt = `As a voice coach, provide speaking advice for this resume section:

Section: ${section}
Content: "${content}"

Provide voice coaching tips in JSON format:
{
  "tips": ["Emphasize key achievements", "Pause after each bullet point"],
  "practicePoints": ["Practice pronouncing technical terms", "Work on confident delivery"],
  "tone": "confident and enthusiastic"
}`;

      const response = await client.chat.completions.create({
        model: "gpt-3.5-turbo",
        messages: [
          {
            role: "system",
            content: "You are a professional voice coach helping people practice presenting their resume content verbally."
          },
          {
            role: "user",
            content: prompt
          }
        ],
        temperature: 0.8,
        max_tokens: 300
      });

      return JSON.parse(response.choices[0].message.content);
    } catch (error) {
      console.error('Voice coaching error:', error);
      throw new Error('Failed to generate voice coaching feedback');
    }
  }
}

module.exports = new ResumeAI();