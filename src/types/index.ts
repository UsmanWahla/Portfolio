export interface NavLink {
  label: string;
  href: string;
}

export interface Stat {
  value: number;
  suffix?: string;
  label: string;
}

export interface Skill {
  name: string;
  icon: string;
}

export interface SkillCategory {
  title: string;
  skills: Skill[];
}

export interface Experience {
  title: string;
  company: string;
  startDate: string;
  endDate: string;
  responsibilities: string[];
}

export interface Project {
  title: string;
  description: string;
  tags: string[];
  github?: string;
  live?: string;
  featured?: boolean;
}

export interface ProjectScreenshot {
  src: string;
  title: string;
  description: string;
}

export interface FeaturedProject extends Project {
  overview: string;
  role: string;
  responsibilities: string[];
  techStack: string[];
  features: string[];
  challenges: string[];
  solutions: string[];
  architecture: string[];
  screenshots: ProjectScreenshot[];
}

export interface Education {
  degree: string;
  institution: string;
  period: string;
  cgpa: string;
}

export interface Certificate {
  title: string;
  issuer: string;
  date: string;
  url?: string;
}

export interface ContactInfo {
  email: string;
  phone: string;
  linkedin: string;
  github: string;
  location: string;
}

export interface GitHubRepo {
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
}

export interface GitHubProfile {
  login: string;
  name: string | null;
  bio: string | null;
  public_repos: number;
  followers: number;
  following: number;
  avatar_url: string;
  html_url: string;
}
