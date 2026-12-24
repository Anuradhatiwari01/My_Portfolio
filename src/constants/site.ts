import type { NavLink, SocialLink } from '@/types';

/**
 * Site-wide constants: identity, navigation and social links. These are
 * values that many components need but that don't belong to a single
 * page — content for individual sections (hero copy, project data, etc.)
 * belongs in `data/`, not here.
 *
 * TODO(Phase 2): fill in real name, role and links.
 */
export const SITE = {
  name: 'Anuradha Tiwari',
  role: 'Software Engineer',
  tagline: 'Building software that solves real problems.',
  availability: 'Currently looking for Software Engineering Internships',
  internshipCallout: "I'm actively looking for Software Engineering Internship opportunities.",
  email: 'anuradhatiwari2401@gmail.com',
  location: 'India',
  githubUrl: 'https://github.com/Anuradhatiwari01',
  linkedinUrl: 'https://www.linkedin.com/in/anuradha-tiwari2401/',
  /** Swap for the real file once it's added to /public. */
  resumeUrl: '/resume.pdf',
};

export const NAV_LINKS: NavLink[] = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Engineering', href: '#engineering' },
  { label: 'Experience', href: '#experience' },
  { label: 'Writing', href: '#writing' },
  { label: 'Contact', href: '#contact' },
];

export const SOCIAL_LINKS: SocialLink[] = [
  { label: 'LinkedIn', href: SITE.linkedinUrl, icon: 'FiLinkedin' },
  { label: 'GitHub', href: SITE.githubUrl, icon: 'FiGithub' },
  { label: 'Email', href: `mailto:${SITE.email}`, icon: 'FiMail' },
];
