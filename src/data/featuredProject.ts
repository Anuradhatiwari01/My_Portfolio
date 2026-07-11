import type { FeaturedProject } from '@/types';

/**
 * Placeholder content for the one flagship project the Featured Project
 * section showcases. Swap every field for a real project when ready —
 * the component makes no assumptions about this data beyond the shape in
 * types/index.ts.
 */
export const FEATURED_PROJECT: FeaturedProject = {
  name: 'Argus',
  tagline: 'A real-time monitoring platform that watches your services so you don\u2019t have to.',
  problem:
    'Engineering teams were flying blind between deploys — service degradations went unnoticed until customers reported them, and every postmortem started with the same question: "when did this actually start?"',
  solution:
    'Argus ingests health signals from every service, correlates them in real time, and surfaces the one alert that matters instead of the fifty that don\u2019t — with a dashboard fast enough to actually trust during an incident.',
  architecture:
    'A FastAPI ingestion service receives metrics over HTTP and publishes them through Redis; a WebSocket gateway fans updates out to every connected dashboard in under 200ms. PostgreSQL stores time-series history for trend queries, and the whole stack runs as containerized services on AWS behind a load balancer.',
  architectureFlow: ['Client', 'API Gateway', 'Redis Pub/Sub', 'PostgreSQL', 'Dashboard'],
  challenges:
    'The hard part was never receiving metrics — it was deciding what to do with fifty thousand of them a minute. Static thresholds produced so much noise that a real outage looked identical to a normal Tuesday. I ended up building a rolling per-metric baseline instead, which cut false alerts dramatically in testing.',
  learning:
    'I went in thinking this was a frontend problem — a dashboard. I came out understanding it was mostly a data problem: what to store, what to discard, and how fast you can afford to be wrong. That reframe changed how I read every system I\u2019ve touched since.',
  techStack: [
    { label: 'React', icon: 'SiReact' },
    { label: 'Next.js', icon: 'SiNextdotjs' },
    { label: 'FastAPI', icon: 'SiFastapi' },
    { label: 'PostgreSQL', icon: 'SiPostgresql' },
    { label: 'Docker', icon: 'SiDocker' },
    { label: 'AWS', icon: 'FaAws' },
  ],
  githubUrl: 'https://github.com/your-username/argus',
  liveUrl: 'https://argus-demo.example.com',
};
