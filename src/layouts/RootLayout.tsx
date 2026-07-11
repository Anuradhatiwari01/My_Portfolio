import { Outlet } from 'react-router-dom';
import { Navbar } from '@/components/layout';

/**
 * Top-level page shell: sticky Navbar + whatever the current route renders
 * via <Outlet />. Footer isn't built yet — added here once it exists.
 */
export function RootLayout() {
  return (
    <div className="bg-background text-body flex min-h-dvh flex-col">
      <Navbar />
      <Outlet />
    </div>
  );
}
