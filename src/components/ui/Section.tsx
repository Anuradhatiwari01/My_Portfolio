import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { fadeInUp } from '@/animations/variants';
import { Container } from './Container';
import { SectionTitle } from './SectionTitle';
import type { SectionTitleProps } from './SectionTitle';

export interface SectionProps extends Pick<SectionTitleProps, 'eyebrow' | 'title' | 'description'> {
  id: string;
  children: ReactNode;
}

/** Page section whose heading fades in once when scrolled into view. */
export function Section({ id, children, ...heading }: SectionProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id={id} className="border-glass-border w-full border-t">
      <Container className="py-[clamp(4rem,7vw,7rem)]">
        <motion.div
          initial={shouldReduceMotion ? 'visible' : 'hidden'}
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={fadeInUp}
        >
          <SectionTitle {...heading} />
        </motion.div>
        <div className="mt-10 lg:mt-12">{children}</div>
      </Container>
    </section>
  );
}
