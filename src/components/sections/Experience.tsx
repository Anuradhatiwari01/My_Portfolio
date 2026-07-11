import { motion, useReducedMotion } from 'framer-motion';
import { FiBriefcase, FiMail } from 'react-icons/fi';
import { Button, CalloutBanner, Card, Container, SectionTitle } from '@/components/ui';
import { fadeInUp, staggerContainer } from '@/animations/variants';
import { EXPERIENCE_PILLARS } from '@/data/experiencePillars';
import { SITE } from '@/constants/site';

/**
 * There's no job history to list, so this section doesn't pretend
 * otherwise or apologize for it — it reframes the same honest fact
 * (no employer yet) as four concrete things that have actually happened:
 * open source, shipped personal projects, problem solving without a
 * team, and a self-directed learning habit. Closes on one direct,
 * unhedged callout rather than trailing off.
 */
export function Experience() {
  const shouldReduceMotion = useReducedMotion();
  const initial = shouldReduceMotion ? 'visible' : 'hidden';

  return (
    <section id="experience">
      <Container className="py-24 sm:py-28 lg:py-36">
        <motion.div
          initial={initial}
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={fadeInUp}
        >
          <SectionTitle
            eyebrow="Experience"
            title="Building Toward My First Professional Experience"
            description="I haven't had a job title yet — but I've spent the last few years building the muscles one requires: shipping real software, reading other people's code, and learning in public instead of waiting for permission to start."
          />
        </motion.div>

        <motion.div
          initial={initial}
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={staggerContainer}
          className="mt-16 grid gap-6 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4"
        >
          {EXPERIENCE_PILLARS.map((pillar) => (
            <motion.div key={pillar.title} variants={fadeInUp}>
              <Card interactive padding="lg" className="h-full">
                <span className="bg-accent mb-6 block h-px w-8" aria-hidden="true" />
                <h3 className="text-heading mb-3 text-lg">{pillar.title}</h3>
                <p className="text-body text-sm leading-relaxed">{pillar.description}</p>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={initial}
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={fadeInUp}
          className="mt-12 lg:mt-16"
        >
          <CalloutBanner
            icon={<FiBriefcase className="text-xl" aria-hidden="true" />}
            action={
              <Button variant="primary" size="md" icon={<FiMail />} href={`mailto:${SITE.email}`}>
                Get in Touch
              </Button>
            }
          >
            {SITE.internshipCallout}
          </CalloutBanner>
        </motion.div>
      </Container>
    </section>
  );
}
