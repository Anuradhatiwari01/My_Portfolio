import { motion, useReducedMotion } from 'framer-motion';
import { Container, ProfileLinksCard, SectionTitle, StatCard } from '@/components/ui';
import { fadeInUp, staggerContainer } from '@/animations/variants';
import { CODING_PROFILES, CODING_STATS } from '@/data/problemSolving';
import { PLATFORM_ICONS } from '@/lib/platformIcons';

/**
 * Backs up About's "Problem Solving" claim with actual numbers instead of
 * repeating it. Three headline-number cards (LeetCode, GitHub, Open
 * Source) plus one directory card (Coding Profiles) — deliberately not a
 * fourth identical stat card, so the grid doesn't read as four of the
 * same thing.
 */
export function ProblemSolving() {
  const shouldReduceMotion = useReducedMotion();
  const initial = shouldReduceMotion ? 'visible' : 'hidden';

  return (
    <section id="problem-solving">
      <Container className="py-24 sm:py-28 lg:py-32">
        <motion.div
          initial={initial}
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={fadeInUp}
        >
          <SectionTitle
            eyebrow="Problem Solving"
            title="Practice, measured."
            description="Philosophy is cheap without reps behind it — these numbers are where the habit actually shows up: problems solved, code shipped, and pull requests reviewed by people who didn't have to say yes."
          />
        </motion.div>

        <motion.div
          initial={initial}
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={staggerContainer}
          className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4"
        >
          {CODING_STATS.map((stat) => {
            const Icon = PLATFORM_ICONS[stat.icon];
            return (
              <motion.div key={stat.id} variants={fadeInUp}>
                <StatCard
                  icon={<Icon />}
                  value={stat.value}
                  label={stat.label}
                  detail={stat.detail}
                  href={stat.href}
                  linkLabel={stat.linkLabel}
                />
              </motion.div>
            );
          })}

          <motion.div variants={fadeInUp}>
            <ProfileLinksCard
              title="Coding Profiles"
              profiles={CODING_PROFILES.map((profile) => {
                const Icon = PLATFORM_ICONS[profile.icon];
                return {
                  label: profile.label,
                  username: profile.username,
                  href: profile.href,
                  icon: <Icon />,
                };
              })}
            />
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
}
