import type { IconType } from 'react-icons';
import { FiCode, FiLayout, FiServer } from 'react-icons/fi';
import { motion, useReducedMotion } from 'framer-motion';
import { ArticleCard, Container, SectionTitle } from '@/components/ui';
import { fadeInUp, staggerContainer } from '@/animations/variants';
import { ARTICLES } from '@/data/articles';

/** Maps Article.thumbnailIcon to a component — same pattern as lib/techIcons.ts. */
const ARTICLE_ICONS: Record<string, IconType> = {
  FiCode,
  FiServer,
  FiLayout,
};

/**
 * Three placeholder articles, styled like Apple News cards: image up top,
 * kicker category, headline, one-line excerpt, quiet date/read-time
 * footer. The whole card is the link, not just the title.
 */
export function Writing() {
  const shouldReduceMotion = useReducedMotion();
  const initial = shouldReduceMotion ? 'visible' : 'hidden';

  return (
    <section id="writing">
      <Container className="py-24 sm:py-28 lg:py-32">
        <motion.div
          initial={initial}
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={fadeInUp}
        >
          <SectionTitle
            eyebrow="Writing"
            title="Notes from actually building things."
            description="I write when I've been wrong about something long enough to have a better answer now — not a running log of everything I've touched."
          />
        </motion.div>

        <motion.div
          initial={initial}
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={staggerContainer}
          className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:mt-20 lg:grid-cols-3"
        >
          {ARTICLES.map((article) => {
            const Icon = ARTICLE_ICONS[article.thumbnailIcon];
            return (
              <motion.div key={article.id} variants={fadeInUp}>
                <ArticleCard
                  thumbnail={<Icon className="text-4xl" aria-hidden="true" />}
                  category={article.category}
                  title={article.title}
                  excerpt={article.excerpt}
                  date={article.date}
                  readTime={article.readTime}
                  href={article.href}
                />
              </motion.div>
            );
          })}
        </motion.div>
      </Container>
    </section>
  );
}
