import type { Principle } from '@/types';

/**
 * The three cards in the About section. Deliberately not a biography —
 * each one is a stance, not a feature list. Placeholder copy; swap for
 * your own voice, but keep the same "specific claim, not a buzzword"
 * shape when you do.
 */
export const PRINCIPLES: Principle[] = [
  {
    title: 'Clean Code',
    description:
      "Code is read far more than it's written. I optimize for the next person opening the file — including me, six months from now — over saving a few keystrokes today.",
  },
  {
    title: 'Problem Solving',
    description:
      "I'd rather spend an hour on the actual problem than a day on the wrong one. Most bugs are misunderstandings wearing a stack trace.",
  },
  {
    title: 'Continuous Learning',
    description:
      "Tools change every year; fundamentals don't. I chase the fundamentals first and let the frameworks follow, not the other way around.",
  },
];
