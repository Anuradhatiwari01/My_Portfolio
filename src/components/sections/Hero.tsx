import { motion, useReducedMotion } from 'framer-motion';
import { FiArrowRight, FiDownload, FiUser } from 'react-icons/fi';
import { Badge, Button, Container } from '@/components/ui';
import { fadeInUp, staggerContainer } from '@/animations/variants';
import { SITE } from '@/constants/site';

/**
 * First thing a visitor sees. Two-column on desktop (copy left, portrait
 * right), stacked on mobile with copy first so the headline reads before
 * any image. Entrance motion is a single fade-up stagger on mount only —
 * no scroll-triggered or looping animation, per the "subtle only" brief.
 */
export function Hero() {
  const shouldReduceMotion = useReducedMotion();
  // When the user prefers reduced motion, skip the animated entrance and
  // render everything in its final state immediately.
  const initial = shouldReduceMotion ? 'visible' : 'hidden';

  return (
    <section className="relative overflow-hidden">
      <Container className="grid items-center gap-16 pt-16 pb-24 sm:pt-20 sm:pb-28 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12 lg:pt-24 lg:pb-32">
        <motion.div
          variants={staggerContainer}
          initial={initial}
          animate="visible"
          className="flex flex-col items-start gap-7"
        >
          <motion.div variants={fadeInUp}>
            <Badge dot dotColor="success">
              {SITE.availability}
            </Badge>
          </motion.div>

          <motion.p variants={fadeInUp} className="text-heading -mb-3 text-xl font-semibold">
            {SITE.name}
          </motion.p>

          <motion.h1
            variants={fadeInUp}
            className="text-heading xl:text-display text-4xl sm:text-5xl lg:text-6xl"
          >
            <span className="block">Building software</span>
            <span className="block">that solves</span>
            <span className="text-accent block">real problems.</span>
          </motion.h1>

          <motion.p variants={fadeInUp} className="text-body max-w-md text-lg leading-relaxed">
            Computer Science undergraduate at Sitare University. I build full-stack and AI
            applications with Java, Python and TypeScript, and contribute to open source projects
            such as Local Deep Research and WhisperKey.
          </motion.p>

          <motion.div variants={fadeInUp} className="flex flex-wrap items-center gap-4 pt-1">
            <Button variant="primary" size="lg" icon={<FiArrowRight />} href="#projects">
              Explore Projects
            </Button>
            <Button
              variant="secondary"
              size="lg"
              icon={<FiDownload />}
              href={SITE.resumeUrl}
              download="Anuradha_Tiwari_Resume.pdf"
            >
              Download Resume
            </Button>
          </motion.div>
        </motion.div>

        <motion.div
          variants={fadeInUp}
          initial={initial}
          animate="visible"
          className="relative mx-auto w-full max-w-60 sm:max-w-sm lg:mx-0 lg:max-w-none"
        >
          {/* Decorative dot grid — flat color, no gradients, subtle. */}
          <svg
            aria-hidden="true"
            className="text-border absolute -top-6 -right-6 -z-10 hidden h-32 w-32 sm:block"
            fill="none"
          >
            <pattern id="hero-dots" width="14" height="14" patternUnits="userSpaceOnUse">
              <circle cx="1.5" cy="1.5" r="1.5" fill="currentColor" />
            </pattern>
            <rect width="100%" height="100%" fill="url(#hero-dots)" />
          </svg>

          <div className="border-border bg-accent-light relative aspect-4/5 w-full overflow-hidden rounded-(--radius-xl) border">
            <div className="text-accent/70 flex h-full w-full flex-col items-center justify-center gap-3">
              <FiUser className="text-5xl" aria-hidden="true" />
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
