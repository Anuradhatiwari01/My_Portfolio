import type { CodingProfileLink, CodingStat } from '@/types';

/**
 * Dummy stats for the three "headline number" cards. Swap for real
 * numbers (and real profile URLs) when ready — every value here is a
 * placeholder, not a claim.
 */
export const CODING_STATS: CodingStat[] = [
  {
    id: 'leetcode',
    icon: 'SiLeetcode',
    value: '255+',
    label: 'Problems Solved',
    detail: '30-day streak',
    href: 'https://leetcode.com/your-username',
    linkLabel: 'View Profile',
  },
{
  id: 'github',
  icon: 'SiGithub',
  value: '20+',
  label: 'Repositories',
  detail: 'Public projects and learning repositories',
  href: 'https://github.com/Anuradhatiwari01',
  linkLabel: 'View Profile',
},
  {
  id: 'open-source',
  icon: 'FiGitPullRequest',
  value: '8',
  label: 'Merged Pull Requests',
  detail: 'Contributions across open source and academic projects',
  href: 'https://github.com/pulls?q=is%3Apr+author%3AAnuradhatiwari01+is%3Amerged',
  linkLabel: 'View Pull Requests',
},
];

/**
 * The fourth card — a compact directory rather than another big number,
 * so the grid doesn't read as the same card four times.
 */
export const CODING_PROFILES: CodingProfileLink[] = [
  {
    label: 'LeetCode',
    username: 'anuradha__24',
    icon: 'SiLeetcode',
    href: 'https://leetcode.com/u/anuradha__24/',
  },
  {
    label: 'Codeforces',
    username: '@anuradhacodes24',
    icon: 'SiCodeforces',
    href: 'https://codeforces.com/profile/anuradhacodes24',
  },
  {
  label: 'GeeksforGeeks',
  username: 'anuradhati3uy6',
  icon: 'SiGeeksforgeeks',
  href: 'https://www.geeksforgeeks.org/profile/anuradhati3uy6',
  },
  {
    label: 'GitHub',
    username: '@Anuradhatiwari01',
    icon: 'SiGithub',
    href: 'https://github.com/Anuradhatiwari01',
  },
];
