import type { IconType } from 'react-icons';
import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';
import { Container } from '@/components/ui';
import { SITE, SOCIAL_LINKS } from '@/constants/site';

const SOCIAL_ICONS: Record<string, IconType> = {
  FiLinkedin,
  FiGithub,
  FiMail,
};

/** Formats the build-time ISO timestamp (see vite.config.ts) as "Jul 2026". */
function formatBuildDate(iso: string): string {
  return new Intl.DateTimeFormat('en-US', { month: 'short', year: 'numeric' }).format(
    new Date(iso),
  );
}

/**
 * Site-wide footer: brand + copyright, social links, and a genuine
 * build-time "Last Updated" stamp (not "today" recomputed on every visit
 * — see vite.config.ts's define block for why that distinction matters).
 */
export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-border border-t">
      <Container className="flex flex-col items-center gap-6 py-10 text-center sm:flex-row sm:justify-between sm:text-left">
        <p className="text-muted text-sm">
          &copy; {year} {SITE.name}. All rights reserved.
        </p>

        <div className="flex items-center gap-1">
          {SOCIAL_LINKS.map((social) => {
            const Icon = SOCIAL_ICONS[social.icon];
            return (
              <a
                key={social.label}
                href={social.href}
                target={social.href.startsWith('mailto:') ? undefined : '_blank'}
                rel="noopener noreferrer"
                aria-label={social.label}
                className="text-body hover:text-accent p-2 transition-colors duration-150"
              >
                <Icon className="text-lg" aria-hidden="true" />
              </a>
            );
          })}
        </div>

        <p className="text-muted text-xs tabular-nums">
          Last updated {formatBuildDate(__BUILD_DATE__)}
        </p>
      </Container>
    </footer>
  );
}
