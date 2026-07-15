/**
 * Shared domain types for the portfolio. Keeping these separate from
 * `data/` means the shape of the content is defined independently of any
 * particular data file, so data/projects.ts, data/experience.ts, etc. all
 * import from here instead of redeclaring shapes inline.
 */

export interface NavLink {
  label: string;
  href: string;
}

export interface SocialLink {
  label: string;
  href: string;
  icon: string; // react-icons component name, resolved where rendered
}

export type ProjectCategory = 'AI' | 'Frontend' | 'Backend' | 'Open Source';

export interface Project {
  id: string;
  title: string;
  description: string;
  category: ProjectCategory;
  /** Tech stack chips shown on the card, e.g. ['React', 'Node.js']. */
  tags: string[];
  githubUrl: string;
  /** Omitted for projects without a public demo (e.g. CLI tools, libraries). */
  liveUrl?: string;
}

export interface FeaturedProject {
  name: string;
  tagline: string;
  problem: string;
  solution: string;
  architecture: string;
  /** Short labels for a minimal, text-only system-flow line (e.g. "Client" -> "API" -> "Database"). */
  architectureFlow: string[];
  challenges: string;
  learning: string;
  techStack: TechStackItem[];
  githubUrl: string;
  liveUrl: string;
}

export interface TechStackItem {
  label: string;
  icon: string;
}

export interface Skill {
  title: string;
  description: string;
  icon: string;
}

export interface Principle {
  title: string;
  description: string;
}

export interface TimelineEntry {
  year: string;
  title: string;
  description: string;
}

export interface Article {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  href: string;
  /** Small kicker label above the title, e.g. "Engineering", "Frontend". */
  category: string;
  /** Key into ARTICLE_ICONS (components/sections/Writing.tsx) for the placeholder thumbnail. */
  thumbnailIcon: string;
}

export interface CodingStat {
  id: string;
  icon: string;
  value: string;
  label: string;
  detail: string;
  href: string;
  linkLabel: string;
}

export interface CodingProfileLink {
  label: string;
  username: string;
  icon: string;
  href: string;
}
