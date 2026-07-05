export interface Testimonial {
  quote: string;
  author: string;
  company: string;
  rating: number;
  avatar: string;
}

export interface Project {
  id: string;
  name: string;
  category: string;
  year: string;
  role: string;
  description: string;
  tech: string[];
  image: string;
  longDescription: string;
  process: string;
  typography: string;
  colorPalette: string[];
  results: string;
  testimonial?: Testimonial;
  gallery?: string[];
}

export interface Service {
  id: string;
  number: string;
  title: string;
  description: string;
  details: string[];
  bgImage: string;
}

export interface Award {
  award: string;
  organization: string;
  year: string;
}

export interface BlogPost {
  id: string;
  title: string;
  category: string;
  readTime: string;
  image: string;
  date: string;
  summary: string;
  content: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface ToolSoftware {
  name: string;
  category: string;
  icon: string;
}
