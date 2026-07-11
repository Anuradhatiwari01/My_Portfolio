import type { Project } from '@/types';

/**
 * Four dummy projects for the "Other Projects" grid, one per filter
 * category (AI, Frontend, Backend, Open Source) so every filter has
 * something to show. Swap for real projects when ready — the component
 * makes no assumptions about this data beyond the shape in types/index.ts.
 */
export const PROJECTS: Project[] = [
  {
    id: 'triage',
    title: 'Triage',
    description:
      'Classifies incoming support tickets by urgency and topic before a human ever opens them, cutting average first-response time roughly in half in testing.',
    category: 'AI',
    tags: ['Python', 'FastAPI', 'PostgreSQL'],
    githubUrl: 'https://github.com/your-username/triage',
    liveUrl: 'https://triage-demo.example.com',
  },
  {
    id: 'formwork',
    title: 'Formwork',
    description:
      'A drag-and-drop form builder with live validation preview — built to explore what a genuinely fast editing experience feels like, not just another CRUD app.',
    category: 'Frontend',
    tags: ['React', 'TypeScript', 'Tailwind'],
    githubUrl: 'https://github.com/your-username/formwork',
    liveUrl: 'https://formwork-demo.example.com',
  },
  {
    id: 'ledger-api',
    title: 'Ledger API',
    description:
      'A double-entry bookkeeping service designed so every balance is reconstructable from its event log alone — no field is ever updated in place.',
    category: 'Backend',
    tags: ['Java', 'Spring Boot', 'PostgreSQL'],
    githubUrl: 'https://github.com/your-username/ledger-api',
  },
  {
    id: 'commit-lint-plus',
    title: 'commit-lint-plus',
    description:
      'A small CLI that enforces conventional commits and catches the three mistakes I kept making by hand. A few hundred stars in, still actively maintained.',
    category: 'Open Source',
    tags: ['Node.js', 'TypeScript', 'CLI'],
    githubUrl: 'https://github.com/your-username/commit-lint-plus',
  },
];
