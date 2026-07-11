import { About, FeaturedProject, Hero, Technology } from '@/components/sections';

/**
 * Sections mount here in the same order as NAV_LINKS as they're built.
 * Built so far: Hero, About, Technology, FeaturedProject (nav's
 * "Projects" anchor). Remaining: Engineering, Experience, Writing,
 * Contact.
 */
export function Home() {
  return (
    <main className="flex-1">
      <Hero />
      <About />
      <Technology />
      <FeaturedProject />
    </main>
  );
}
