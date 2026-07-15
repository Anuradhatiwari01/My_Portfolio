import {
  About,
  Contact,
  Experience,
  FeaturedProject,
  Hero,
  ProblemSolving,
  Projects,
  Technology,
  Writing,
} from '@/components/sections';

/**
 * Sections mount here in the same order as NAV_LINKS. Built so far:
 * Hero, About, Technology, FeaturedProject + Projects (nav's "Projects"
 * anchor), Experience, ProblemSolving, Writing, Contact. Remaining:
 * Engineering.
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
      <Contact />
    </main>
  );
}
