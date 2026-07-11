import { Hero } from '@/components/sections';

/**
 * Phase 2: only Navbar + Hero exist. Later sections (About, Projects,
 * Engineering, Experience, Writing, Contact) mount here in the same order
 * as NAV_LINKS as they're built.
 */
export function Home() {
  return (
    <main className="flex-1">
      <Hero />
    </main>
  );
}
