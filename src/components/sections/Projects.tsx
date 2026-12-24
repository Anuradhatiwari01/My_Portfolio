import { ProjectCard, Section } from '@/components/ui';
import { FEATURED_PROJECT, PROJECTS } from '@/data/projects';

export function Projects() {
  return (
    <Section
      id="projects"
      eyebrow="Projects"
      title="Things I've built"
      description="Five projects, some built in teams, from an offline-first site operations app to a small interpreter."
    >
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <ProjectCard project={FEATURED_PROJECT} className="border-accent/40 sm:col-span-2" />
        {PROJECTS.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>
    </Section>
  );
}
