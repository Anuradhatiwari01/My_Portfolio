import type { Principle } from '@/types';

/**
 * Reuses the same Principle shape as data/philosophy.ts (About section) —
 * both are "title + one honest paragraph" cards. Content here is
 * evidence-flavored rather than philosophy-flavored: About explains how
 * this person thinks, this explains what they've actually done without a
 * job title yet.
 */
export const EXPERIENCE_PILLARS: Principle[] = [
  {
    title: 'Open Source',
    description:
      'I read other people\'s pull requests before writing my own — it\'s the fastest way to learn what "production quality" actually means when someone else has to review it.',
  },
  {
    title: 'Personal Projects',
    description:
      'Every project on this site shipped end-to-end: designed, built, deployed, and occasionally broken in production — which taught me more than the build itself did.',
  },
  {
    title: 'Problem Solving',
    description:
      "Without a team to lean on, I've gotten comfortable being the only person debugging a late-night deploy — and good at narrowing down what's actually wrong, fast.",
  },
  {
    title: 'Continuous Learning',
    description:
      "No mentor assigning tasks means I set my own curriculum. Right now that's distributed systems, because building Argus made it obvious how much I didn't know.",
  },
];
