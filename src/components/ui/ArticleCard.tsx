import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

export interface ArticleCardProps {
  thumbnail: ReactNode;
  category: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  href: string;
  className?: string;
}

/**
 * Apple-News-style article card: image up top, kicker category, headline,
 * one-line excerpt, and a quiet date · read-time footer. The whole card
 * is the link target (not just the title), matching how News cards work.
 */
export function ArticleCard({
  thumbnail,
  category,
  title,
  excerpt,
  date,
  readTime,
  href,
  className,
}: ArticleCardProps) {
  return (
    <a
      href={href}
      className={cn(
        'group border-border bg-surface flex h-full flex-col overflow-hidden rounded-(--radius-lg) border',
        'hover:border-accent/40 transition-all duration-200 ease-out hover:-translate-y-1 hover:shadow-[var(--shadow-card-hover)]',
        className,
      )}
    >
      <div className="bg-accent-light aspect-video overflow-hidden">
        <div className="text-accent/60 flex h-full w-full items-center justify-center transition-transform duration-300 ease-out group-hover:scale-105">
          {thumbnail}
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-3 p-6">
        <span className="text-accent text-xs font-semibold tracking-[0.1em] uppercase">
          {category}
        </span>

        <h3 className="text-heading group-hover:text-accent text-lg transition-colors duration-150">
          {title}
        </h3>

        <p className="text-body line-clamp-2 text-sm leading-relaxed">{excerpt}</p>

        <div className="text-muted mt-auto flex items-center gap-2 pt-2 text-xs">
          <span>{date}</span>
          <span aria-hidden="true">&middot;</span>
          <span>{readTime}</span>
        </div>
      </div>
    </a>
  );
}
