import { motion, useReducedMotion } from 'framer-motion';
import { FiArrowRight, FiDownload, FiUser } from 'react-icons/fi';
import { Badge, Button, Container, StatTile } from '@/components/ui';
import { fadeInUp, staggerContainer } from '@/animations/variants';
import { MERGED_PR_COUNT } from '@/data/openSource';
import { DSA_PLATFORMS, GITHUB_STATS } from '@/data/stats';
import { SITE } from '@/constants/site';

const HEADLINE_STATS = [
  { value: MERGED_PR_COUNT, label: 'merged PRs' },
  ...DSA_PLATFORMS.map(({ name, solved }) => ({ value: solved, label: `${name} solved` })),
  { value: GITHUB_STATS.contributions, label: 'GitHub contributions, 1 yr' },
];

/**
 * Two columns on desktop (copy left, large portrait right), stacked on mobile.
 * A strip of headline numbers follows underneath.
 */
export function Hero() {
  const shouldReduceMotion = useReducedMotion();
  const initial = shouldReduceMotion ? 'visible' : 'hidden';

  return (
    <>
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

            <motion.p variants={fadeInUp} className="text-muted -mb-3 font-mono text-lg">
              {SITE.name}
            </motion.p>

            <motion.h1
              variants={fadeInUp}
              className="xl:text-display text-4xl sm:text-5xl lg:text-6xl"
            >
              <span className="block">Building software</span>
              <span className="block">that solves</span>
              <span className="text-gradient block">real problems.</span>
            </motion.h1>

            <motion.p variants={fadeInUp} className="max-w-md text-lg leading-relaxed">
              Computer Science undergraduate at Sitare University. I build full-stack and AI
              applications with Java, Python and TypeScript, and contribute to open source projects
              such as Local Deep Research and WhisperKey.
            </motion.p>

            <motion.div variants={fadeInUp} className="flex flex-wrap items-center gap-4 pt-1">
              <Button size="lg" icon={<FiArrowRight />} href="#projects">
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
            className="relative mx-auto w-full max-w-sm lg:mx-0 lg:max-w-none"
          >
            {/* Soft glow and dot grid behind the portrait. */}
            <div
              className="from-accent/30 to-accent-2/30 absolute -inset-4 -z-10 rounded-[2rem] bg-linear-to-br blur-2xl"
              aria-hidden="true"
            />
            <svg
              aria-hidden="true"
              className="text-accent/30 absolute -top-6 -right-6 -z-10 hidden h-32 w-32 sm:block"
              fill="none"
            >
              <pattern id="hero-dots" width="14" height="14" patternUnits="userSpaceOnUse">
                <circle cx="1.5" cy="1.5" r="1.5" fill="currentColor" />
              </pattern>
              <rect width="100%" height="100%" fill="url(#hero-dots)" />
            </svg>

            <div className="border-border from-accent-light to-surface text-accent/70 flex aspect-4/5 w-full items-center justify-center rounded-(--radius-xl) border bg-linear-to-br">
              {/* Photo placeholder */}
              <FiUser className="text-5xl" aria-hidden="true" />
            </div>
          </motion.div>
        </Container>
      </section>

      <Container>
        <div className="glass grid grid-cols-2 gap-6 rounded-(--radius-xl) p-6 sm:p-8 lg:grid-cols-4">
          {HEADLINE_STATS.map((stat) => (
            <StatTile key={stat.label} {...stat} />
          ))}
        </div>
      </Container>
    </>
  );
}
