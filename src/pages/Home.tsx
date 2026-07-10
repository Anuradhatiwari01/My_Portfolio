import { FiArrowRight, FiCode, FiPenTool } from 'react-icons/fi';
import { Container, Button, Card, SectionTitle } from '@/components/ui';

/**
 * Temporary Phase 1 placeholder. This is NOT the final homepage — it exists
 * only to prove the design tokens, Tailwind config and base components
 * (Button, Card, SectionTitle, Container) render correctly. Replace with
 * the real Hero/About/Projects/etc. sections in Phase 2.
 */
export function Home() {
  return (
    <Container as="main" className="flex flex-1 flex-col gap-16 py-24">
      <SectionTitle
        eyebrow="Phase 1 · Setup"
        title="Design system online."
        description="Colors, type scale, spacing and the four base components are wired up and ready for Phase 2 sections."
        align="left"
      />

      <div className="flex flex-wrap items-center gap-3">
        <Button variant="primary" icon={<FiArrowRight />}>
          Primary action
        </Button>
        <Button variant="secondary">Secondary action</Button>
        <Button variant="ghost">Ghost action</Button>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <Card interactive>
          <FiCode className="text-accent mb-4 text-xl" />
          <h3 className="text-heading mb-1.5 text-lg">Clean Code</h3>
          <p className="text-body text-sm leading-relaxed">
            Card component with hover elevation, ready for skill/feature tiles.
          </p>
        </Card>
        <Card interactive>
          <FiPenTool className="text-accent mb-4 text-xl" />
          <h3 className="text-heading mb-1.5 text-lg">Consistent spacing</h3>
          <p className="text-body text-sm leading-relaxed">
            Section rhythm driven by the --spacing-section token, not one-off values.
          </p>
        </Card>
        <Card>
          <h3 className="text-heading mb-1.5 text-lg">Static card</h3>
          <p className="text-body text-sm leading-relaxed">
            interactive={'{false}'} for non-clickable surfaces like stat tiles.
          </p>
        </Card>
      </div>
    </Container>
  );
}
