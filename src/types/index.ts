// Product types
export interface Product {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  features: string[];
  image: string;
}

// Testimonial types
export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  relation: string;
  image?: string;
}

// Process step types
export interface ProcessStep {
  id: string;
  number: number;
  title: string;
  description: string;
  icon: string;
}

// Audio track types
export interface AudioTrack {
  id: string;
  title: string;
  src: string;
  duration?: number;
  transcript?: string;
}

// Memory types for sample experience
export interface Memory {
  id: string;
  title: string;
  year: string;
  description: string;
  image: string;
  audio: AudioTrack;
}

// Contact form types
export interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  message: string;
}

// Navigation types
export interface NavItem {
  label: string;
  path: string;
  children?: NavItem[];
}
