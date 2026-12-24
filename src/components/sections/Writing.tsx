import { ArticleCard, Section } from '@/components/ui';
import { ARTICLES } from '@/data/articles';

export function Writing() {
  return (
    <Section id="writing" eyebrow="Writing" title="On Medium">
      <div className="grid grid-cols-1 gap-6">
        {ARTICLES.map((article) => (
          <ArticleCard key={article.href} {...article} />
        ))}
      </div>
    </Section>
  );
}
