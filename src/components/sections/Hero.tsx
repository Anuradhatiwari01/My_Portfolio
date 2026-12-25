import { motion, useReducedMotion } from 'framer-motion';
import { FiArrowRight, FiDownload } from 'react-icons/fi';
import { Badge, Button, Card, Container, StatTile } from '@/components/ui';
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
      <section className="relative flex min-h-[calc(100dvh-var(--nav-height))] items-center overflow-hidden">
        <Container className="grid gap-16 py-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-12">
          <motion.div
            variants={staggerContainer}
            initial={initial}
            animate="visible"
            className="flex flex-col items-start gap-7 font-mono"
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
              className="text-[clamp(min(8.5vw,2rem),5vw,5.5rem)] leading-[1.1] whitespace-nowrap"
            >
              <span className="block">Building software</span>
              <span className="block">that solves</span>
              <span className="text-accent block">real problems.</span>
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

          <div className="relative mx-auto aspect-4/5 w-full max-w-sm lg:mr-0 lg:aspect-auto lg:h-full lg:min-h-[32rem] lg:max-w-lg">
            {/* Soft glow and dot grid behind the portrait. */}
            <div
              className="from-accent/30 to-accent-2/30 absolute -inset-4 -z-10 rounded-[2rem] bg-linear-to-br blur-3xl"
              aria-hidden="true"
            />
            <svg
              aria-hidden="true"
              className="text-accent/50 absolute -top-6 -right-6 -z-10 hidden h-32 w-32 sm:block"
              fill="none"
            >
              <pattern id="hero-dots" width="14" height="14" patternUnits="userSpaceOnUse">
                <circle cx="1.5" cy="1.5" r="1.5" fill="currentColor" />
              </pattern>
              <rect width="100%" height="100%" fill="url(#hero-dots)" />
            </svg>

            <Card padding="none" className="h-full overflow-hidden">
              <img
                src="/profile.webp"
                alt={SITE.name}
                width={864}
                height={1152}
                fetchPriority="high"
                className="absolute inset-0 h-full w-full object-cover object-top"
              />
            </Card>
          </div>
        </Container>
      </section>

      <Container className="pb-16">
        <Card padding="none" className="grid grid-cols-2 gap-6 p-6 sm:p-8 lg:grid-cols-4">
          {HEADLINE_STATS.map((stat) => (
            <StatTile key={stat.label} {...stat} />
          ))}
        </Card>
      </Container>
    </>
  );
}
