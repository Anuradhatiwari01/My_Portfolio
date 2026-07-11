import type { IconType } from 'react-icons';
import { FiCpu, FiGitBranch, FiGithub, FiLayout, FiServer } from 'react-icons/fi';
import { Button } from './Button';
import { Tag } from './Tag';
import type { Project, ProjectCategory } from '@/types';
import { cn } from '@/lib/cn';

const CATEGORY_ICON: Record<ProjectCategory, IconType> = {
  AI: FiCpu,
  Frontend: FiLayout,
  Backend: FiServer,
  'Open Source': FiGitBranch,
};

export interface ProjectCardProps {
  project: Project;
  className?: string;
}

/**
 * Self-contained project card — image placeholder, title, description,
 * tech tags, and GitHub/Live Demo actions. Pure presentation, no
 * animation logic of its own, so it can be reused inside a static grid
 * or, as in the Projects section, wrapped in a motion.div by the parent
 * for filter transitions without the card needing to know about either.
 */
export function ProjectCard({ project, className }: ProjectCardProps) {
  const CategoryIcon = CATEGORY_ICON[project.category];

  return (
    <div
      className={cn(
        'group border-border bg-surface flex h-full flex-col overflow-hidden rounded-(--radius-lg) border',
        'hover:border-accent/40 transition-all duration-200 ease-out hover:-translate-y-1 hover:shadow-[var(--shadow-card-hover)]',
        className,
      )}
    >
      <div className="bg-accent-light flex aspect-video items-center justify-center overflow-hidden">
        <CategoryIcon
          className="text-accent/60 text-4xl transition-transform duration-300 ease-out group-hover:scale-110"
          aria-hidden="true"
        />
      </div>

      <div className="flex flex-1 flex-col gap-4 p-6">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-heading text-lg">{project.title}</h3>
          <span className="bg-accent-light text-accent shrink-0 rounded-full px-2.5 py-1 text-[11px] font-medium">
            {project.category}
          </span>
        </div>

        <p className="text-body text-sm leading-relaxed">{project.description}</p>

        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <Tag key={tag}>{tag}</Tag>
          ))}
        </div>

        <div className="mt-auto flex items-center gap-3 pt-2">
          <Button
            variant="secondary"
            size="sm"
            icon={<FiGithub />}
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Code
          </Button>
          {project.liveUrl && (
            <Button
              variant="ghost"
              size="sm"
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Live Demo
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
