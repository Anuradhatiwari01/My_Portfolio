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

/** Introduction on the left, a terminal window with the headline numbers on the right. */
export function Hero() {
  const shouldReduceMotion = useReducedMotion();
  const initial = shouldReduceMotion ? 'visible' : 'hidden';

  return (
    <section>
      <Container className="grid grid-cols-1 items-center gap-12 py-14 sm:py-20 lg:grid-cols-[1.15fr_0.85fr]">
        <motion.div
          variants={staggerContainer}
          initial={initial}
          animate="visible"
          className="flex flex-col items-start gap-6"
        >
          <motion.div variants={fadeInUp}>
            <Badge dot dotColor="success">
              {SITE.availability}
            </Badge>
          </motion.div>

          <motion.h1 variants={fadeInUp} className="text-4xl sm:text-5xl">
            {SITE.name}
            <span
              className="bg-accent ml-2 inline-block h-[0.9em] w-[0.5ch] animate-pulse align-baseline"
              aria-hidden="true"
            />
          </motion.h1>

          <motion.p
            variants={fadeInUp}
            className="text-accent font-terminal text-3xl leading-tight"
          >
            Building software that solves real problems.
          </motion.p>

          <motion.p variants={fadeInUp} className="max-w-lg text-lg leading-relaxed">
            Computer Science undergraduate at Sitare University. I build full-stack and AI
            applications with Java, Python and TypeScript, and contribute to open source projects
            such as Local Deep Research and WhisperKey.
          </motion.p>

          <motion.div variants={fadeInUp} className="flex flex-wrap items-center gap-4 font-mono">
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
          className="glass w-full overflow-hidden rounded-(--radius-xl)"
        >
          <div className="border-border flex items-center gap-1.5 border-b px-4 py-2.5">
            {[0, 1, 2].map((dot) => (
              <span key={dot} className="bg-border h-3 w-3 rounded-full" aria-hidden="true" />
            ))}
            <span className="text-muted font-terminal ml-2 text-lg">anuradha@portfolio: ~</span>
          </div>

          <div className="p-6">
            {/* Photo placeholder */}
            <div
              className="border-accent/40 bg-accent-light text-accent mb-6 flex h-32 w-32 items-center justify-center rounded-(--radius-lg) border border-dashed"
              aria-hidden="true"
            >
              <FiUser className="text-5xl" />
            </div>
            <p className="text-accent font-terminal mb-4 text-xl">$ stats --summary</p>
            <div className="grid grid-cols-2 gap-5">
              {HEADLINE_STATS.map((stat) => (
                <StatTile key={stat.label} {...stat} />
              ))}
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
