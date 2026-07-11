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
    value: '350+',
    label: 'Problems Solved',
    detail: 'Top 12% worldwide · 45-day streak',
    href: 'https://leetcode.com/your-username',
    linkLabel: 'View Profile',
  },
  {
    id: 'github',
    icon: 'SiGithub',
    value: '1.2k+',
    label: 'Contributions This Year',
    detail: '42 repositories · 180 stars earned',
    href: 'https://github.com/your-username',
    linkLabel: 'View Profile',
  },
  {
    id: 'open-source',
    icon: 'FiGitPullRequest',
    value: '25+',
    label: 'Pull Requests Merged',
    detail: 'Across 10 different open source projects',
    href: 'https://github.com/your-username?tab=pull-requests',
    linkLabel: 'View Contributions',
  },
];

/**
 * The fourth card — a compact directory rather than another big number,
 * so the grid doesn't read as the same card four times.
 */
export const CODING_PROFILES: CodingProfileLink[] = [
  {
    label: 'LeetCode',
    username: '@your-username',
    icon: 'SiLeetcode',
    href: 'https://leetcode.com/your-username',
  },
  {
    label: 'Codeforces',
    username: '@your-username',
    icon: 'SiCodeforces',
    href: 'https://codeforces.com/profile/your-username',
  },
  {
    label: 'HackerRank',
    username: '@your-username',
    icon: 'SiHackerrank',
    href: 'https://hackerrank.com/your-username',
  },
  {
    label: 'GitHub',
    username: '@your-username',
    icon: 'SiGithub',
    href: 'https://github.com/your-username',
  },
];
