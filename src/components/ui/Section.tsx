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

/** Page section with a heading, fading in once when scrolled into view. */
export function Section({ id, children, ...heading }: SectionProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id={id}>
      <Container className="py-16 sm:py-20 lg:py-24">
        <motion.div
          initial={shouldReduceMotion ? 'visible' : 'hidden'}
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={fadeInUp}
        >
          <SectionTitle {...heading} />
          <div className="mt-10 lg:mt-12">{children}</div>
        </motion.div>
      </Container>
    </section>
  );
}
