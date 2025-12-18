import { LucideIcon } from 'lucide-react';

export type Language = 'zh' | 'en';
export type Theme = 'light' | 'dark';

export interface BusinessService {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  features: string[];
  techStack?: string[]; // Simplified tech architecture representation
  chartType?: 'line' | 'pie' | 'radar' | 'bar'; // For visualization
  demoImage: string; // New: Image/Video thumbnail for the solution
}

export interface NewsItem {
  id: number;
  title: string;
  summary: string;
  date: string;
  image: string;
}

export interface StatItem {
  label: string;
  value: string;
  icon: LucideIcon;
}

export interface TimelineItem {
  year: string;
  title: string;
  description: string;
}

export interface NavItem {
  name: string;
  path: string;
}

export interface ContactInfo {
  address: string;
  phone: string;
  email: string;
}

// Content Structure
export interface AppContent {
  nav: {
    items: NavItem[];
  };
  footer: {
    desc: string;
    quickLinks: string;
    coreBusiness: string;
    contact: string;
    rights: string;
  };
  home: {
    hero: {
      badge: string;
      title1: string;
      title2: string;
      subtitle: string;
      btnSolution: string;
      btnContact: string;
    };
    intro: {
      title1: string;
      title2: string;
      desc: string;
    };
    services: {
      title: string;
      subtitle: string;
      learnMore: string;
    };
    clients: string;
    clientList: string[]; // Added client list
    news: {
      title: string;
      subtitle: string;
      more: string;
    };
    cta: {
      title: string;
      desc: string;
      btn: string;
    };
  };
  solutions: {
    arch: string;
    features: string;
    demo: string;
    apply: string;
    generate: string; // Button text for generation
    generating: string; // Loading text
  };
  about: {
    title: string;
    subtitle: string;
    mission: string;
    missionDesc: string;
    vision: string;
    visionDesc: string;
    teamTitle: string; // New
    teamDesc: string; // New
    rdCenter: string; // New
    cooperation: string; // New
  };
  news: {
    title: string;
    subtitle: string;
    readMore: string;
  };
  contact: {
    title: string;
    subtitle: string;
    form: {
      success: string;
      wait: string;
      sendNew: string;
      name: string;
      company: string;
      phone: string;
      email: string;
      interest: string;
      interestPlaceholder: string;
      other: string;
      message: string;
      submit: string;
    };
    info: {
      address: string;
      phone: string;
      email: string;
    }
  };
  data: {
    services: BusinessService[];
    stats: StatItem[];
    news: NewsItem[];
    timeline: TimelineItem[];
    contact: ContactInfo;
  }
}