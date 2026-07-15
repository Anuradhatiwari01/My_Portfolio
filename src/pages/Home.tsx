import {
  About,
  Experience,
  FeaturedProject,
  Hero,
  ProblemSolving,
  Projects,
  Technology,
  Writing,
} from '@/components/sections';

/**
 * Sections mount here in the same order as NAV_LINKS as they're built.
 * Built so far: Hero, About, Technology, FeaturedProject + Projects
 * (nav's "Projects" anchor), Experience, ProblemSolving, Writing.
 * Remaining: Engineering, Contact.
 */
export function Home() {
  return (
    <main className="flex-1">
      <Hero />
      <About />
      <Technology />
      <FeaturedProject />
      <Projects />
      <Experience />
      <ProblemSolving />
      <Writing />
    </main>
  );
}
