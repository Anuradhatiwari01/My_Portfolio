/** Shared domain types, kept apart from `data/` so content shape is defined in one place. */

export interface NavLink {
  label: string;
  href: string;
}

export interface SocialLink {
  label: string;
  href: string;
  icon: string; // react-icons component name, resolved where rendered
}

export interface Project {
  title: string;
  description: string;
  tags: string[];
  githubUrl: string;
  /** Hides the code link while the repository is private. */
  privateRepo?: boolean;
  liveUrl?: string;
  /** Headline number shown beside the title. */
  metric?: string;
  /** Short bullet points about my own work on a team project. */
  contributions?: string[];
}

export interface OpenSourceRepo {
  name: string;
  url: string;
  description: string;
  summary: string;
  pullRequests: { number: number; title: string }[];
  /** Link to pull requests still waiting for review. */
  openUrl?: string;
}

export interface Metric {
  label: string;
  value: number;
}

export interface SkillGroup {
  label: string;
  items: string[];
}

export interface Article {
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  href: string;
  category: string;
}
