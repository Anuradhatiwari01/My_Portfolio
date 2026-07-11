import { About, FeaturedProject, Hero, Projects, Technology } from '@/components/sections';

/**
 * Sections mount here in the same order as NAV_LINKS as they're built.
 * Built so far: Hero, About, Technology, FeaturedProject + Projects
 * (both live under nav's "Projects" anchor — FeaturedProject is the
 * flagship, Projects is the filterable grid right after it). Remaining:
 * Engineering, Experience, Writing, Contact.
 */
export function Home() {
  return (
    <main className="flex-1">
      <Hero />
      <About />
      <Technology />
      <FeaturedProject />
      <Projects />
    </main>
  );
}
