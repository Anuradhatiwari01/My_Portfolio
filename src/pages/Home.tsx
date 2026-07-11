import { About, Hero } from '@/components/sections';

/**
 * Sections mount here in the same order as NAV_LINKS as they're built.
 * Built so far: Hero, About. Remaining: Projects, Engineering, Experience,
 * Writing, Contact.
 */
export function Home() {
  return (
    <main className="flex-1">
      <Hero />
      <About />
    </main>
  );
}
