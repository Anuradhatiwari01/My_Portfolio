import { motion, useReducedMotion } from 'framer-motion';
import { FiArrowUpRight, FiGithub, FiMonitor } from 'react-icons/fi';
import { Button, Container, DetailRow, TechCard } from '@/components/ui';
import { fadeIn, fadeInUp } from '@/animations/variants';
import { FEATURED_PROJECT } from '@/data/featuredProject';
import { TECH_ICONS } from '@/lib/techIcons';

/**
 * One large, premium project treated the way Apple treats a single
 * product page: a big name and claim, one large hero visual, then a
 * calm spec-sheet of detail rows — not a card grid of many projects.
 * "Other projects" get a denser grid elsewhere; this section only ever
 * shows one.
 */
export function FeaturedProject() {
  const shouldReduceMotion = useReducedMotion();
  const initial = shouldReduceMotion ? 'visible' : 'hidden';
  const project = FEATURED_PROJECT;

  return (
    <section id="projects">
      <Container className="py-24 sm:py-28 lg:py-32">
        <motion.div
          initial={initial}
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={fadeInUp}
          className="mx-auto flex max-w-2xl flex-col items-center gap-6 text-center"
        >
          <span className="text-accent flex items-center gap-2 text-xs font-semibold tracking-[0.14em] uppercase">
            <span className="bg-accent h-1.5 w-1.5 rounded-full" aria-hidden="true" />
            Featured Project
          </span>

          <h2 className="text-heading text-4xl sm:text-5xl lg:text-6xl">{project.name}</h2>

          <p className="text-body max-w-xl text-lg leading-relaxed">{project.tagline}</p>

          <div className="mt-2 flex flex-wrap items-center justify-center gap-4">
            <Button
              variant="primary"
              size="lg"
              icon={<FiArrowUpRight />}
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Live Demo
            </Button>
            <Button
              variant="secondary"
              size="lg"
              icon={<FiGithub />}
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              View Code
            </Button>
          </div>
        </motion.div>

        <motion.div
          initial={initial}
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={fadeIn}
          className="mx-auto mt-16 max-w-5xl lg:mt-20"
        >
          <div className="border-border bg-surface overflow-hidden rounded-(--radius-xl) border shadow-[var(--shadow-card-hover)]">
            <div className="border-border flex items-center gap-1.5 border-b px-4 py-3">
              <span className="bg-border h-2.5 w-2.5 rounded-full" aria-hidden="true" />
              <span className="bg-border h-2.5 w-2.5 rounded-full" aria-hidden="true" />
              <span className="bg-border h-2.5 w-2.5 rounded-full" aria-hidden="true" />
            </div>
            <div className="bg-accent-light text-accent/70 flex aspect-video flex-col items-center justify-center gap-3">
              <FiMonitor className="text-5xl" aria-hidden="true" />
              <span className="text-sm font-medium">Product preview</span>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={initial}
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={fadeInUp}
          className="mx-auto mt-20 max-w-4xl lg:mt-24"
        >
          <DetailRow label="Problem">
            <p>{project.problem}</p>
          </DetailRow>

          <DetailRow label="Solution">
            <p>{project.solution}</p>
          </DetailRow>

          <DetailRow label="Architecture">
            <p>{project.architecture}</p>
            <div className="mt-5 flex flex-wrap items-center gap-x-2 gap-y-3">
              {project.architectureFlow.map((step, index) => (
                <span key={step} className="flex items-center gap-2">
                  <span className="bg-accent-light text-accent rounded-full px-3 py-1 text-xs font-medium">
                    {step}
                  </span>
                  {index < project.architectureFlow.length - 1 && (
                    <span className="text-muted" aria-hidden="true">
                      &rarr;
                    </span>
                  )}
                </span>
              ))}
            </div>
          </DetailRow>

          <DetailRow label="Tech Stack">
            <div className="flex flex-wrap gap-3">
              {project.techStack.map((tech) => {
                const Icon = TECH_ICONS[tech.icon];
                return <TechCard key={tech.label} icon={<Icon />} label={tech.label} />;
              })}
            </div>
          </DetailRow>

          <DetailRow label="Challenges">
            <p>{project.challenges}</p>
          </DetailRow>

          <DetailRow label="What I Learned" className="border-b">
            <p>{project.learning}</p>
          </DetailRow>
        </motion.div>
      </Container>
    </section>
  );
}
