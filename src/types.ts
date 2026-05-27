export interface Skill {
  name: string;
  level: number; // percentage 0-100
  category: 'frontend' | 'backend' | 'database' | 'other' | 'insurance';
}

export interface TimelineEvent {
  year: string;
  role: string;
  company: string;
  description: string;
  skills: string[];
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: string; // Lucide icon name
  category: 'tech' | 'insurance';
  benefits: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  description: string;
  tags: string[];
  image: string; // descriptive fallback patterns or simulated screen
  liveUrl?: string;
  githubUrl?: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  company?: string;
  text: string;
  avatar: string; // Initials or beautiful colored gradient background
  rating: number;
}
