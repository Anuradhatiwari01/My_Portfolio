import { useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Container, FilterTabs, ProjectCard, SectionTitle } from '@/components/ui';
import { fadeInUp } from '@/animations/variants';
import { PROJECTS } from '@/data/projects';
import type { ProjectCategory } from '@/types';

type FilterOption = 'All' | ProjectCategory;

const FILTERS: FilterOption[] = ['All', 'AI', 'Frontend', 'Backend', 'Open Source'];

/**
 * Four dummy projects, one per category, filterable by that category.
 * Sits directly below FeaturedProject in the page — that section carries
 * the single flagship project; this one is the wider, denser sample.
 */
export function Projects() {
  const shouldReduceMotion = useReducedMotion();
  const initial = shouldReduceMotion ? 'visible' : 'hidden';
  const [filter, setFilter] = useState<FilterOption>('All');

  const filteredProjects = useMemo(
    () => (filter === 'All' ? PROJECTS : PROJECTS.filter((project) => project.category === filter)),
    [filter],
  );

  return (
    <section id="more-projects">
      <Container className="py-24 sm:py-28 lg:py-32">
        <motion.div
          initial={initial}
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={fadeInUp}
          className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between"
        >
          <SectionTitle
            eyebrow="Other Projects"
            title="A few more, in less depth."
            description="Smaller in scope than Argus, but each one taught me something a tutorial wouldn't have."
          />
          <FilterTabs options={FILTERS} active={filter} onChange={setFilter} />
        </motion.div>

        <motion.div layout className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:mt-16">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? undefined : { opacity: 0, y: -12 }}
                transition={{ duration: 0.25, ease: 'easeOut' }}
              >
                <ProjectCard project={project} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </Container>
    </section>
  );
}
