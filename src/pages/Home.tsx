import {
  Contact,
  Education,
  Hero,
  OpenSource,
  Projects,
  Skills,
  Statistics,
  Writing,
} from '@/components/sections';

/** Sections follow the same order as NAV_LINKS. */
export function Home() {
  return (
    <main className="flex-1">
      <Hero />
      <OpenSource />
      <Statistics />
      <Projects />
      <Skills />
      <Education />
      <Writing />
      <Contact />
    </main>
  );
}
