import type { NavLink, SocialLink } from '@/types';

/** Identity and links used across components. Section content lives in `data/`. */
export const SITE = {
  name: 'Anuradha Tiwari',
  availability: 'Currently looking for Software Engineering Internships',
  internshipCallout: "I'm actively looking for Software Engineering Internship opportunities.",
  email: 'anuradhatiwari2401@gmail.com',
  location: 'Lucknow, India',
  githubUrl: 'https://github.com/Anuradhatiwari01',
  linkedinUrl: 'https://www.linkedin.com/in/anuradha-tiwari2401/',
  resumeUrl: '/resume.pdf',
};

export const NAV_LINKS: NavLink[] = [
  { label: 'Open Source', href: '#open-source' },
  { label: 'Stats', href: '#stats' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Education', href: '#education' },
  { label: 'Writing', href: '#writing' },
  { label: 'Contact', href: '#contact' },
];

export const SOCIAL_LINKS: SocialLink[] = [
  { label: 'LinkedIn', href: SITE.linkedinUrl, icon: 'FiLinkedin' },
  { label: 'GitHub', href: SITE.githubUrl, icon: 'FiGithub' },
  { label: 'Email', href: `mailto:${SITE.email}`, icon: 'FiMail' },
];
