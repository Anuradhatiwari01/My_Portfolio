import type { Article } from '@/types';

/**
 * Three placeholder articles. Titles and excerpts are written with a
 * specific claim each, on purpose — swap for real posts when ready, but
 * keep the same "one concrete idea, not a topic label" shape.
 */
export const ARTICLES: Article[] = [
  {
    id: 'code-review-blind-spot',
    title: 'Why Most Code Reviews Miss the Real Bug',
    excerpt:
      'Most reviews catch style nits and miss the actual bug — because the actual bug is usually a wrong assumption, not a wrong line.',
    date: 'May 2025',
    readTime: '6 min read',
    category: 'Engineering',
    thumbnailIcon: 'FiCode',
    href: '#',
  },
  {
    id: 'argus-data-problem',
    title: 'What Building Argus Taught Me About Data, Not Code',
    excerpt:
      'I built a monitoring platform expecting a frontend problem. Here\u2019s the reframe that happened somewhere around the third false alert.',
    date: 'April 2025',
    readTime: '8 min read',
    category: 'Systems',
    thumbnailIcon: 'FiServer',
    href: '#',
  },
  {
    id: 'react-pattern-overused',
    title: 'The React Pattern I Finally Stopped Overusing',
    excerpt:
      'useEffect chains that exist only to sync two pieces of state are usually hiding a state design problem, not a hooks problem.',
    date: 'March 2025',
    readTime: '5 min read',
    category: 'Frontend',
    thumbnailIcon: 'FiLayout',
    href: '#',
  },
];
