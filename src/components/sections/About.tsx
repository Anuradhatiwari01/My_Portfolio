import { motion, useReducedMotion } from 'framer-motion';
import { Card, Container, SectionTitle } from '@/components/ui';
import { fadeInUp, staggerContainer } from '@/animations/variants';
import { PRINCIPLES } from '@/data/philosophy';

/**
 * Not a biography — no "started coding at 12" narrative. This section
 * exists to show how the person reasons as an engineer: one stance
 * (the heading + supporting line), then three cards that back it up with
 * a specific claim each rather than a skills list.
 *
 * Motion triggers once on scroll-into-view rather than on mount (unlike
 * Hero, which is above the fold on load), and is skipped entirely when
 * the visitor prefers reduced motion.
 */
export function About() {
  const shouldReduceMotion = useReducedMotion();
  const initial = shouldReduceMotion ? 'visible' : 'hidden';

  return (
    <section id="about">
      <Container className="py-24 sm:py-28 lg:py-36">
        <motion.div
          initial={initial}
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={fadeInUp}
        >
          <SectionTitle
            eyebrow="Engineering Philosophy"
            title="Every line of code is a decision someone else will have to live with."
            description="I care less about being clever and more about being clear — code that explains itself, systems that fail loudly instead of silently, and estimates I'm willing to be wrong about in public. Most of engineering is judgment under uncertainty; I try to leave good reasons behind, not just working code."
          />
        </motion.div>

        <motion.div
          initial={initial}
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={staggerContainer}
          className="mt-16 grid gap-6 sm:grid-cols-2 lg:mt-20 lg:grid-cols-3"
        >
          {PRINCIPLES.map((principle) => (
            <motion.div key={principle.title} variants={fadeInUp}>
              <Card interactive padding="lg" className="h-full">
                <span className="bg-accent mb-6 block h-px w-8" aria-hidden="true" />
                <h3 className="text-heading mb-3 text-xl">{principle.title}</h3>
                <p className="text-body text-sm leading-relaxed">{principle.description}</p>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
