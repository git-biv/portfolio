import type { NavItem, ContactInfo } from '../types';

// Navigation items
export const navItems: NavItem[] = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

// Typing animation words
export const typingWords: string[] = [
  'IT Support',
  'Graphic Designer',
  'Web Developer',
  'Tech Enthusiast',
];

// About description
export const aboutDescription = `Saya adalah seorang IT Support dan Graphic Designer yang memiliki minat besar pada dunia teknologi, desain visual, dan pengembangan web. Saya senang mempelajari teknologi baru, mengikuti perkembangan industri digital, dan menciptakan solusi yang dapat memberikan manfaat bagi banyak orang. Saya dikenal sebagai pribadi yang haus akan ilmu, cepat beradaptasi dengan lingkungan baru, serta memiliki kemampuan bekerja sama dalam tim maupun secara mandiri. Dengan kombinasi kemampuan teknis dan kreativitas, saya terus berusaha mengembangkan diri untuk menghadapi tantangan di dunia teknologi yang terus berkembang.`;

// Skills data
export const skills = [
  { name: 'HTML', category: 'frontend', color: '#E44D26' },
  { name: 'CSS', category: 'frontend', color: '#264de4' },
  { name: 'JavaScript', category: 'frontend', color: '#F7DF1E' },
  { name: 'Python', category: 'backend', color: '#3572A5' },
  { name: 'PHP', category: 'backend', color: '#777BB4' },
  { name: 'C++', category: 'backend', color: '#00599C' },
  { name: 'React', category: 'frontend', color: '#61DAFB' },
  { name: 'MySQL', category: 'backend', color: '#4479A1' },
  { name: 'Microsoft Office', category: 'tools', color: '#D83B01' },
  { name: 'Photoshop', category: 'design', color: '#31A8FF' },
  { name: 'Illustrator', category: 'design', color: '#FF9A00' },
  { name: 'Canva', category: 'design', color: '#00C4CC' },
];

// Contact information
export const contactInfo: ContactInfo[] = [
  {
    type: 'Email',
    value: 'habib662@admin.smk.belajar.id',
    href: 'mailto:habib662@admin.smk.belajar.id',
    icon: 'MdEmail',
  },
  {
    type: 'WhatsApp',
    value: '+62 812 1005 7269',
    href: 'https://wa.me/6281210057269',
    icon: 'FaWhatsapp',
  },
  {
    type: 'GitHub',
    value: 'github.com/git-biv',
    href: 'https://github.com/git-biv',
    icon: 'FaGithub',
  },
  {
    type: 'LinkedIn',
    value: 'Habib Alfiansyah',
    href: 'https://id.linkedin.com/in/habib-alfiansyah-b66052390',
    icon: 'FaLinkedin',
  },
  {
    type: 'Instagram',
    value: '@batrai.cimos',
    href: 'https://www.instagram.com/batrai.cmos?igsh=MXBvbTlubHNycXJ5NQ==',
    icon: 'FaInstagram',
  },
];
// Personal info
export const personalInfo = {
  name: 'Habib Alfiansyah',
  title: 'IT Support & Graphic Designer',
  tagline: 'Passionate about Technology and Digital Creativity',
};
