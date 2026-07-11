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
import { motion, useReducedMotion } from 'framer-motion';
import { Container, Marquee, SectionTitle, TechCard } from '@/components/ui';
import { fadeInUp } from '@/animations/variants';
import { TECH_STACK } from '@/data/techStack';

/** Maps the `icon` string stored in data/techStack.ts to an actual component. */
const ICONS: Record<string, IconType> = {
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

// Two rows scrolling in opposite directions at slightly different speeds
// reads as deliberate rather than mechanical — a common touch in
// Linear/Vercel-style logo walls.
const ROW_ONE = TECH_STACK.slice(0, 6);
const ROW_TWO = TECH_STACK.slice(6);

/**
 * A continuously scrolling, two-row technology wall rather than a static
 * skills list. No progress bars, percentages or star ratings by design —
 * see TechCard's docstring for why. Content is placeholder; swap
 * data/techStack.ts for your real stack when ready.
 */
export function Technology() {
  const shouldReduceMotion = useReducedMotion();
  const initial = shouldReduceMotion ? 'visible' : 'hidden';

  return (
    <section id="stack">
      <Container className="py-24 sm:py-28 lg:py-32">
        <motion.div
          initial={initial}
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={fadeInUp}
        >
          <SectionTitle
            eyebrow="Tech Stack"
            title="Tools I default to, not a checklist."
            description="No proficiency bars here — just what shows up most often when I'm building something end-to-end, from the API to the interface people actually touch."
          />
        </motion.div>
      </Container>

      <motion.div
        initial={initial}
        whileInView="visible"
        viewport={{ once: true, margin: '-80px' }}
        variants={fadeInUp}
        className="mt-16 flex flex-col gap-5 lg:mt-20"
      >
        <Marquee direction="forward" duration={32}>
          {ROW_ONE.map((tech) => {
            const Icon = ICONS[tech.icon];
            return <TechCard key={tech.label} icon={<Icon />} label={tech.label} />;
          })}
        </Marquee>

        <Marquee direction="reverse" duration={38}>
          {ROW_TWO.map((tech) => {
            const Icon = ICONS[tech.icon];
            return <TechCard key={tech.label} icon={<Icon />} label={tech.label} />;
          })}
        </Marquee>
      </motion.div>
    </section>
  );
}
