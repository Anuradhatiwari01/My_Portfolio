import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FiDownload } from 'react-icons/fi';
import { Button } from '@/components/ui';
import { ThemeToggle } from './ThemeToggle';
import { NAV_LINKS, SITE } from '@/constants/site';
import { useLockBodyScroll } from '@/hooks';

interface MobileNavProps {
  isOpen: boolean;
  onClose: () => void;
}

/**
 * Full-screen nav overlay for < md breakpoints. Separated from Navbar so
 * Navbar stays focused on the desktop bar; this owns its own open/close
 * animation and body-scroll lock.
 */
export function MobileNav({ isOpen, onClose }: MobileNavProps) {
  useLockBodyScroll(isOpen);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="bg-background fixed inset-0 top-(--nav-height) z-40 flex flex-col font-mono lg:hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <nav className="flex flex-1 flex-col gap-1 overflow-y-auto px-6 pt-8 pb-6">
            {NAV_LINKS.map((link, index) => (
              <motion.a
                key={link.href}
                href={link.href}
                onClick={onClose}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, delay: index * 0.04, ease: 'easeOut' }}
                className="border-border text-heading hover:text-accent border-b py-4 text-2xl transition-colors"
              >
                {link.label}
              </motion.a>
            ))}
          </nav>

          <div className="border-border flex items-center justify-between gap-3 border-t px-6 py-6">
            <ThemeToggle />
            <Button
              variant="primary"
              icon={<FiDownload />}
              className="flex-1"
              onClick={() => {
                onClose();
                window.open(SITE.resumeUrl, '_blank', 'noopener,noreferrer');
              }}
            >
              Download Resume
            </Button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
