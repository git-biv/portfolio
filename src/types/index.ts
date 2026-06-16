// Theme types
export type Theme = 'dark' | 'light';

// Navigation types
export interface NavItem {
  id: string;
  label: string;
  href: string;
}

// Skill types
export interface Skill {
  name: string;
  icon: string; // icon component name
  category: 'frontend' | 'backend' | 'design' | 'tools';
}

// Contact info types
export interface ContactInfo {
  type: string;
  value: string;
  href: string;
  icon: string;
}
