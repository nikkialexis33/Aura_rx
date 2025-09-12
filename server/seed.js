const db = require('./config/database');
const { v4: uuidv4 } = require('uuid');

// Sample resume data for testing
const sampleResumeData = {
  personalInfo: {
    fullName: "Alex Johnson",
    email: "alex.johnson@email.com",
    phone: "(555) 123-4567",
    address: "San Francisco, CA",
    linkedIn: "linkedin.com/in/alexjohnson",
    website: "alexjohnson.dev",
    summary: "Experienced full-stack software engineer with 6+ years of expertise in React, Node.js, and cloud technologies. Proven track record of leading cross-functional teams and delivering scalable web applications that serve millions of users. Passionate about creating clean, efficient code and mentoring junior developers."
  },
  experience: [
    {
      id: uuidv4(),
      company: "TechCorp Solutions",
      position: "Senior Software Engineer",
      startDate: "2022-01",
      endDate: "",
      current: true,
      location: "San Francisco, CA",
      bullets: [
        "Led development of microservices architecture serving 2M+ daily active users, resulting in 40% improvement in system performance",
        "Architected and implemented CI/CD pipelines using Docker and Kubernetes, reducing deployment time from 2 hours to 15 minutes",
        "Mentored 4 junior developers and established coding standards that decreased bug reports by 35%",
        "Collaborated with product managers and designers to deliver 12+ major features ahead of schedule"
      ]
    },
    {
      id: uuidv4(),
      company: "InnovateLab",
      position: "Full Stack Developer",
      startDate: "2020-03",
      endDate: "2022-01",
      current: false,
      location: "Austin, TX",
      bullets: [
        "Built responsive web applications using React, TypeScript, and Node.js for B2B SaaS platform",
        "Optimized database queries and implemented caching strategies, improving API response times by 60%",
        "Integrated third-party APIs including Stripe, Twilio, and AWS services to enhance product functionality",
        "Participated in agile development process and contributed to sprint planning and code reviews"
      ]
    },
    {
      id: uuidv4(),
      company: "StartupXYZ",
      position: "Frontend Developer",
      startDate: "2018-06",
      endDate: "2020-03",
      current: false,
      location: "Remote",
      bullets: [
        "Developed mobile-first responsive websites using HTML5, CSS3, and JavaScript for 20+ clients",
        "Implemented modern JavaScript frameworks including React and Vue.js to create dynamic user interfaces",
        "Collaborated with UX/UI designers to translate mockups into pixel-perfect, interactive web experiences",
        "Maintained 98% client satisfaction rate through effective communication and timely project delivery"
      ]
    }
  ],
  education: [
    {
      id: uuidv4(),
      institution: "University of California, Berkeley",
      degree: "Bachelor of Science",
      field: "Computer Science",
      startDate: "2014-08",
      endDate: "2018-05",
      gpa: "3.7",
      honors: ["Dean's List", "CS Department Honor Society"]
    }
  ],
  skills: [
    "JavaScript", "TypeScript", "React", "Node.js", "Python", "SQL", "NoSQL",
    "AWS", "Docker", "Kubernetes", "Git", "GraphQL", "REST APIs", "Jest",
    "MongoDB", "PostgreSQL", "Redis", "Microservices", "Agile/Scrum"
  ],
  projects: [
    {
      id: uuidv4(),
      name: "E-Commerce Platform",
      description: "Full-stack e-commerce solution with real-time inventory management, payment processing, and order tracking. Built with React, Node.js, and MongoDB.",
      technologies: ["React", "Node.js", "MongoDB", "Stripe API", "Socket.io"],
      startDate: "2023-01",
      endDate: "2023-06",
      link: "https://github.com/alexjohnson/ecommerce-platform"
    },
    {
      id: uuidv4(),
      name: "Task Management App",
      description: "Collaborative project management tool with real-time updates, file sharing, and team communication features. Supports both web and mobile platforms.",
      technologies: ["React Native", "Firebase", "Redux", "WebSocket"],
      startDate: "2022-08",
      endDate: "2022-12",
      link: "https://github.com/alexjohnson/task-manager"
    }
  ],
  achievements: [
    "AWS Certified Solutions Architect - Associate (2023)",
    "Winner of Internal Hackathon 2022 - Best Innovation Award",
    "Published technical article 'Optimizing React Performance' with 10K+ views",
    "Speaker at San Francisco JavaScript Meetup (2023)",
    "Contributed to 5+ open-source projects with 100+ GitHub stars"
  ]
};

async function seedDatabase() {
  try {
    console.log('Seeding database with sample data...');
    
    // Create sample user
    const userId = 'sample-user-123';
    const resumeId = uuidv4();
    const now = new Date().toISOString();
    
    // Insert sample resume
    await new Promise((resolve, reject) => {
      db.run(
        `INSERT INTO resumes (
          id, userId, title, currentTemplate, personalInfo, experience, 
          education, skills, projects, achievements, createdAt, updatedAt, isPublic, shareId
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          resumeId,
          userId,
          'Alex Johnson - Software Engineer',
          'modern',
          JSON.stringify(sampleResumeData.personalInfo),
          JSON.stringify(sampleResumeData.experience),
          JSON.stringify(sampleResumeData.education),
          JSON.stringify(sampleResumeData.skills),
          JSON.stringify(sampleResumeData.projects),
          JSON.stringify(sampleResumeData.achievements),
          now,
          now,
          1,
          'sample-share-123'
        ],
        function(err) {
          if (err) reject(err);
          else resolve(this.lastID);
        }
      );
    });
    
    // Create initial version
    const versionId = uuidv4();
    await new Promise((resolve, reject) => {
      db.run(
        'INSERT INTO resume_versions (id, resumeId, versionNumber, data, changeDescription) VALUES (?, ?, ?, ?, ?)',
        [
          versionId,
          resumeId,
          1,
          JSON.stringify({ ...sampleResumeData, id: resumeId, userId }),
          'Initial sample resume'
        ],
        function(err) {
          if (err) reject(err);
          else resolve(this.lastID);
        }
      );
    });
    
    console.log('✅ Database seeded successfully!');
    console.log(`📄 Sample resume ID: ${resumeId}`);
    console.log(`🔗 Share link: /share/sample-share-123`);
    console.log(`👤 User ID: ${userId}`);
    
  } catch (error) {
    console.error('❌ Failed to seed database:', error);
  }
}

// Run seeding if this file is executed directly
if (require.main === module) {
  seedDatabase().then(() => {
    console.log('Seeding completed. You can now start the server.');
    process.exit(0);
  }).catch((error) => {
    console.error('Seeding failed:', error);
    process.exit(1);
  });
}

module.exports = { seedDatabase, sampleResumeData };