import type { IconType } from 'react-icons';
import { FaAws, FaJava } from 'react-icons/fa';
import {
  SiDocker,
  SiFastapi,
  SiGit,
  SiMongodb,
  SiNextdotjs,
  SiPostgresql,
  SiPython,
  SiReact,
  SiSpringboot,
  SiTailwindcss,
} from 'react-icons/si';

/**
 * Resolves the `icon` string stored on any TechStackItem (data/techStack.ts,
 * data/featuredProject.ts, ...) to an actual component. One shared map so
 * every section referencing a technology renders the same mark for it —
 * add new technologies here once, use the key anywhere.
 */
export const TECH_ICONS: Record<string, IconType> = {
  SiReact,
  FaJava,
  SiPython,
  SiFastapi,
  SiSpringboot,
  SiDocker,
  FaAws,
  SiGit,
  SiPostgresql,
  SiMongodb,
  SiTailwindcss,
  SiNextdotjs,
};
