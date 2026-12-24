import type { Project } from '@/types';

const GITHUB = 'https://github.com/Anuradhatiwari01';

export const FEATURED_PROJECT: Project = {
  title: 'Alarsio',
  description:
    'Offline-first construction operations platform for small Indian contractors, built by a team.',
  metric: '18 merged PRs',
  contributions: [
    'Daily Reporting: reports, photos and web review, with offline drafts and sync on the phone',
    'Audit and guards: audit log, rate limit, retention purge and schema checks in Postgres',
    "Owner's overview of every site for a day, and CSV data export",
  ],
  tags: ['Next.js', 'TypeScript', 'Expo', 'Supabase', 'PostgreSQL'],
  githubUrl: 'https://github.com/alarsio-labs/alarsio-web',
  liveUrl: 'https://alarsio.com',
};

export const PROJECTS: Project[] = [
  {
    title: 'Connecto',
    description:
      'Video consultation platform with screen share, consented recording and transcription, chat, guest join, waiting room, session notes and goals.',
    tags: ['Next.js', 'NestJS', 'LiveKit', 'Prisma', 'PostgreSQL'],
    githubUrl: `${GITHUB}/Connecto`,
    privateRepo: true,
  },
  {
    title: 'ContextIQ',
    description:
      'Question answering over your own PDF, DOCX and text files. Extraction, chunking, embeddings and per-user isolation are built; cited answers come next.',
    tags: ['In progress', 'Python', 'PostgreSQL', 'pgvector'],
    githubUrl: `${GITHUB}/ContextIQ`,
    privateRepo: true,
  },
  {
    title: 'GitMate AI',
    description:
      'Chat assistant for Git and GitHub that explains errors, generates commands and warns before destructive ones.',
    tags: ['React', 'FastAPI', 'Groq', 'Tailwind'],
    githubUrl: `${GITHUB}/GitMate-AI`,
    privateRepo: true,
    liveUrl: 'https://git-mate-ai-phi.vercel.app',
  },
  {
    title: 'CALC Interpreter',
    description:
      'A small math-style language built from scratch by a team: tokenizer, parser and evaluator. I built the evaluator and the web playground.',
    tags: ['Java'],
    githubUrl: `${GITHUB}/calc-Interpreter-java`,
    liveUrl: 'https://calc-interpreter-975x.onrender.com',
  },
];
