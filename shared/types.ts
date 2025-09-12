// Resume data model
export interface Resume {
  id: string;
  userId: string;
  title: string;
  currentTemplate: 'classic' | 'compact' | 'creative' | 'modern';
  personalInfo: PersonalInfo;
  experience: Experience[];
  education: Education[];
  skills: string[];
  projects: Project[];
  achievements: string[];
  createdAt: Date;
  updatedAt: Date;
  isPublic: boolean;
  shareId?: string;
}

export interface PersonalInfo {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  linkedIn?: string;
  website?: string;
  summary: string;
}

export interface Experience {
  id: string;
  company: string;
  position: string;
  startDate: string;
  endDate?: string;
  current: boolean;
  bullets: string[];
  location: string;
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  field: string;
  startDate: string;
  endDate?: string;
  gpa?: string;
  honors?: string[];
}

export interface Project {
  id: string;
  name: string;
  description: string;
  technologies: string[];
  link?: string;
  startDate: string;
  endDate?: string;
}

// Resume version for history tracking
export interface ResumeVersion {
  id: string;
  resumeId: string;
  versionNumber: number;
  data: Resume;
  changeDescription: string;
  createdAt: Date;
}

// AI feedback types
export interface AIFeedback {
  overall: {
    score: number;
    summary: string;
    improvements: string[];
  };
  sections: {
    [key: string]: {
      score: number;
      feedback: string;
      suggestions: string[];
    };
  };
}

export interface RewriteRequest {
  type: 'bullet' | 'field' | 'section';
  content: string;
  context?: string;
  tone?: 'professional' | 'creative' | 'technical';
}

export interface RewriteResponse {
  original: string;
  rewritten: string;
  explanation: string;
}