import type { IconType } from 'react-icons';
import { FiGitPullRequest } from 'react-icons/fi';
import { SiCodeforces, SiGithub,SiGeeksforgeeks, SiLeetcode } from 'react-icons/si';

/**
 * Resolves the `icon` string on CodingStat / CodingProfileLink data to an
 * actual component — same "store a key, resolve where it renders"
 * pattern as lib/techIcons.ts, kept in its own file since these are
 * coding-platform marks rather than tech-stack marks.
 */
export const PLATFORM_ICONS: Record<string, IconType> = {
  SiLeetcode,
  SiGithub,
  SiCodeforces,
  SiGeeksforgeeks,
  FiGitPullRequest,
};
