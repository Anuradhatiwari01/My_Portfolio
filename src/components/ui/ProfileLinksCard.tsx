import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

export interface ProfileLinkItem {
  label: string;
  username: string;
  icon: ReactNode;
  href: string;
}

export interface ProfileLinksCardProps {
  title: string;
  profiles: ProfileLinkItem[];
  className?: string;
}

/**
 * A compact directory of outbound profile links inside one card — the
 * "elsewhere" pattern, distinct from StatCard's single-number focus so a
 * grid mixing both doesn't read as four identical cards. Generic enough
 * to reuse for any link list, not just coding platforms.
 */
export function ProfileLinksCard({ title, profiles, className }: ProfileLinksCardProps) {
  return (
    <div
      className={cn(
        'border-border bg-surface flex h-full flex-col gap-4 rounded-(--radius-lg) border p-6',
        className,
      )}
    >
      <p className="text-heading/80 text-sm font-medium">{title}</p>
      <ul className="divide-border flex flex-1 flex-col divide-y">
        {profiles.map((profile) => (
          <li key={profile.label}>
            <a
              href={profile.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-3 py-2.5 first:pt-0 last:pb-0"
            >
              <span className="flex items-center gap-3">
                <span className="text-body/70 group-hover:text-accent text-lg transition-colors duration-150">
                  {profile.icon}
                </span>
                <span className="text-heading group-hover:text-accent text-sm font-medium transition-colors duration-150">
                  {profile.label}
                </span>
              </span>
              <span className="text-muted text-xs">{profile.username}</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
