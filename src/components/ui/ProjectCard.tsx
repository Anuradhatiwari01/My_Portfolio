import { FiArrowUpRight, FiGithub } from 'react-icons/fi';
import { Button } from './Button';
import { Card } from './Card';
import { Tag } from './Tag';
import { EXTERNAL_LINK } from '@/lib/externalLink';
import { cn } from '@/lib/cn';
import type { Project } from '@/types';

export interface ProjectCardProps {
  project: Project;
  className?: string;
}

export function ProjectCard({ project, className }: ProjectCardProps) {
  return (
    <Card padding="lg" className={cn('flex h-full flex-col gap-4', className)}>
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="text-xl">{project.title}</h3>
        {project.metric && (
          <span className="text-accent font-mono text-sm font-bold tabular-nums">
            {project.metric}
          </span>
        )}
      </div>
      <p className="text-body max-w-[75ch] text-sm leading-relaxed">{project.description}</p>

      {project.contributions && (
        <ul className="text-body max-w-[75ch] list-disc space-y-1 pl-5 text-sm leading-relaxed">
          {project.contributions.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      )}

      <div className="flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <Tag key={tag}>{tag}</Tag>
        ))}
      </div>

      <div className="mt-auto flex flex-wrap items-center gap-3 pt-2">
        {project.liveUrl && (
          <Button
            variant="secondary"
            size="sm"
            icon={<FiArrowUpRight />}
            href={project.liveUrl}
            aria-label={`${project.title} live site`}
            {...EXTERNAL_LINK}
          >
            Live
          </Button>
        )}
        {!project.privateRepo && (
          <Button
            variant="ghost"
            size="sm"
            icon={<FiGithub />}
            href={project.githubUrl}
            aria-label={`${project.title} code on GitHub`}
            {...EXTERNAL_LINK}
          >
            Code
          </Button>
        )}
      </div>
    </Card>
  );
}
