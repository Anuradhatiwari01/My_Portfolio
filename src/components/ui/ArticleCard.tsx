import { FiArrowUpRight } from 'react-icons/fi';
import { Card } from './Card';
import { EXTERNAL_LINK } from '@/lib/externalLink';
import type { Article } from '@/types';

/** The whole card is the link, not just the title. */
export function ArticleCard({ title, excerpt, date, readTime, href, category }: Article) {
  return (
    <Card padding="none" className="h-full">
      <a href={href} {...EXTERNAL_LINK} className="group flex h-full flex-col gap-3 p-8">
        <span className="hud text-accent text-xs">{category}</span>
        <h3 className="text-heading group-hover:text-accent flex justify-between gap-3 text-lg">
          {title}
          <FiArrowUpRight className="mt-1 shrink-0" aria-hidden="true" />
        </h3>
        <p className="text-body max-w-[75ch] text-sm leading-relaxed">{excerpt}</p>
        <p className="text-muted mt-auto pt-2 text-xs tabular-nums">
          {date} &middot; {readTime}
        </p>
      </a>
    </Card>
  );
}
