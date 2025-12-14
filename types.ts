export interface PersonalInfo {
  name: string;
  title: string;
  subtitle: string;
  bio: string;
  location: string;
  email: string;
  phone: string;
  resumeLink: string;
}

export interface SocialLinks {
  github: string;
  linkedin: string;
  twitter: string;
  portfolio: string;
}

export interface Skills {
  frontend: string[];
  backend: string[];
  databases: string[];
  tools: string[];
}

export interface Experience {
  id: number;
  title: string;
  company: string;
  location: string;
  duration: string;
  description: string[];
  technologies: string[];
}

export interface Project {
  id: number;
  title: string;
  description: string;
  longDescription: string;
  technologies: string[];
  features: string[];
  image: string;
  githubLink: string;
  liveLink: string;
  featured: boolean;
}

export interface Education {
  id: number;
  degree: string;
  field: string;
  institution: string;
  location: string;
  duration: string;
  grade: string;
}

export interface NavItem {
  name: string;
  href: string;
}