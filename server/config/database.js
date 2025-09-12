const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.join(__dirname, '../data/resume.db');

// Initialize database
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Error opening database:', err.message);
  } else {
    console.log('Connected to SQLite database');
    initializeTables();
  }
});

function initializeTables() {
  // Resumes table
  db.run(`
    CREATE TABLE IF NOT EXISTS resumes (
      id TEXT PRIMARY KEY,
      userId TEXT NOT NULL,
      title TEXT NOT NULL,
      currentTemplate TEXT DEFAULT 'classic',
      personalInfo TEXT NOT NULL,
      experience TEXT DEFAULT '[]',
      education TEXT DEFAULT '[]',
      skills TEXT DEFAULT '[]',
      projects TEXT DEFAULT '[]',
      achievements TEXT DEFAULT '[]',
      createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
      updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP,
      isPublic BOOLEAN DEFAULT 0,
      shareId TEXT UNIQUE
    )
  `);

  // Resume versions table
  db.run(`
    CREATE TABLE IF NOT EXISTS resume_versions (
      id TEXT PRIMARY KEY,
      resumeId TEXT NOT NULL,
      versionNumber INTEGER NOT NULL,
      data TEXT NOT NULL,
      changeDescription TEXT,
      createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (resumeId) REFERENCES resumes (id) ON DELETE CASCADE
    )
  `);

  // Users table (simple for now)
  db.run(`
    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      email TEXT UNIQUE NOT NULL,
      passwordHash TEXT,
      createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);
}

module.exports = db;