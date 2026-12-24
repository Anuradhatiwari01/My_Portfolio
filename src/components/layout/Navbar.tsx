import { useState } from 'react';
import type { MouseEvent } from 'react';
import { FiDownload, FiMenu, FiX } from 'react-icons/fi';
import { Button, Container } from '@/components/ui';
import { ThemeToggle } from './ThemeToggle';
import { MobileNav } from './MobileNav';
import { NAV_LINKS, SITE } from '@/constants/site';
import { useScrollPosition } from '@/hooks';
import { cn } from '@/lib/cn';

function getInitials(name: string) {
  return name
    .split(' ')
    .filter(Boolean)
    .map((word) => word[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
}

/**
 * Sticky site header. Transparent at the top of the page, gains a
 * background + border once scrolled (via useScrollPosition) so it never
 * competes with the hero but stays legible over content further down.
 */
export function Navbar() {
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);
  const scrolled = useScrollPosition(8);
  const initials = getInitials(SITE.name);

  const scrollToTop = (event: MouseEvent) => {
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header
      className={cn(
        'sticky top-0 z-50 h-(--nav-height) transition-[background-color,border-color] duration-200',
        scrolled
          ? 'border-border bg-background/70 border-b backdrop-blur-md'
          : 'border-b border-transparent bg-transparent',
      )}
    >
      <Container className="flex h-full items-center justify-between">
        <a
          href="#"
          onClick={scrollToTop}
          className="text-heading hover:text-accent rounded-(--radius-sm) text-lg font-semibold transition-colors"
          aria-label={`${SITE.name} — back to top`}
        >
          {initials}
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-6 font-mono lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group text-body hover:text-heading relative py-1 text-sm whitespace-nowrap transition-colors duration-150"
            >
              {link.label}
              <span className="bg-accent absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 transition-transform duration-200 ease-out group-hover:scale-x-100" />
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <ThemeToggle />
          <Button
            size="sm"
            icon={<FiDownload />}
            onClick={() => window.open(SITE.resumeUrl, '_blank', 'noopener,noreferrer')}
          >
            Resume
          </Button>
        </div>

        <button
          type="button"
          onClick={() => setIsMobileNavOpen((open) => !open)}
          aria-label={isMobileNavOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isMobileNavOpen}
          className="text-heading flex h-9 w-9 items-center justify-center lg:hidden"
        >
          {isMobileNavOpen ? (
            <FiX className="text-xl" aria-hidden="true" />
          ) : (
            <FiMenu className="text-xl" aria-hidden="true" />
          )}
        </button>
      </Container>

      <MobileNav isOpen={isMobileNavOpen} onClose={() => setIsMobileNavOpen(false)} />
    </header>
  );
}
