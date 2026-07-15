import { Outlet } from 'react-router-dom';
import { Footer, Navbar } from '@/components/layout';

/**
 * Top-level page shell: sticky Navbar, the current route's content via
 * <Outlet />, and the site-wide Footer.
 */
export function RootLayout() {
  return (
    <div className="bg-background text-body flex min-h-dvh flex-col">
      <Navbar />
      <Outlet />
      <Footer />
    </div>
  );
}
