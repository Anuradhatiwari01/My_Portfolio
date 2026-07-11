import type { TechStackItem } from '@/types';

/**
 * Dummy/placeholder tech list for the Technology section. `icon` is a key
 * into the ICONS map in components/sections/Technology.tsx, following the
 * same "store an identifier, resolve the component where it renders"
 * pattern as SOCIAL_LINKS in constants/site.ts.
 */
export const TECH_STACK: TechStackItem[] = [
  { label: 'React', icon: 'SiReact' },
  { label: 'Java', icon: 'FaJava' },
  { label: 'Python', icon: 'SiPython' },
  { label: 'FastAPI', icon: 'SiFastapi' },
  { label: 'Spring Boot', icon: 'SiSpringboot' },
  { label: 'Docker', icon: 'SiDocker' },
  { label: 'AWS', icon: 'FaAws' },
  { label: 'Git', icon: 'SiGit' },
  { label: 'PostgreSQL', icon: 'SiPostgresql' },
  { label: 'MongoDB', icon: 'SiMongodb' },
  { label: 'Tailwind', icon: 'SiTailwindcss' },
  { label: 'Next.js', icon: 'SiNextdotjs' },
];
