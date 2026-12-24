import type { SkillGroup } from '@/types';

export const SKILLS: SkillGroup[] = [
  {
    label: 'Languages',
    items: ['Java', 'Python', 'JavaScript', 'TypeScript', 'SQL', 'HTML', 'CSS'],
  },
  {
    label: 'Web',
    items: ['React', 'Next.js', 'Node.js', 'NestJS', 'FastAPI', 'Spring Boot', 'REST APIs'],
  },
  {
    label: 'Data',
    items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'Supabase', 'Firebase', 'Prisma'],
  },
  {
    label: 'AI / ML',
    items: ['RAG', 'LLM agents', 'LangChain', 'OpenAI APIs', 'PyTorch', 'Scikit-learn'],
  },
  {
    label: 'Tools',
    items: ['Git', 'GitHub', 'Docker', 'Linux', 'CI/CD', 'Postman', 'Vercel', 'Render'],
  },
];
