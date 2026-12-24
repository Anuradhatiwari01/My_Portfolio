import { Outlet } from 'react-router-dom';
import { Footer, Navbar } from '@/components/layout';

/**
 * Top-level page shell: sticky Navbar, the current route's content via
 * <Outlet />, and the site-wide Footer.
 */
export function RootLayout() {
  return (
    <div className="bg-background text-body flex min-h-dvh flex-col">
      <a
        href="#main"
        className="bg-accent text-surface sr-only z-[60] rounded-(--radius-md) px-4 py-2 focus:not-sr-only focus:absolute focus:top-3 focus:left-3"
      >
        Skip to content
      </a>
      <Navbar />
      <div id="main" tabIndex={-1} className="flex flex-1 flex-col">
        <Outlet />
      </div>
      <Footer />
    </div>
  );
}
