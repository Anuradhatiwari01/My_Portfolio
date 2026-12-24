import { Card, Section } from '@/components/ui';
import { SKILLS } from '@/data/skills';

const SKILL_COUNT = SKILLS.reduce((sum, group) => sum + group.items.length, 0);

/** Numbered layers, with each skill drawn as a typewriter key. */
export function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="Skills"
      title={`${SKILL_COUNT} tools and technologies`}
      description="Grouped by where I use them: languages, web, data, AI and everyday tooling."
    >
      <ol className="space-y-4">
        {SKILLS.map((group, index) => (
          <li key={group.label}>
            <Card className="grid grid-cols-1 items-center gap-5 md:grid-cols-[14rem_1fr]">
              <div className="flex items-baseline gap-3">
                <span className="text-accent font-mono text-4xl font-bold" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className="text-lg">
                  {group.label}
                  <span className="text-muted block text-xs font-normal">
                    {group.items.length} items
                  </span>
                </h3>
              </div>
              <ul className="flex flex-wrap gap-x-3 gap-y-4">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="border-border bg-surface text-heading rounded-(--radius-lg) border px-3.5 py-2 font-mono text-sm shadow-[0_4px_0_var(--color-border)]"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </Card>
          </li>
        ))}
      </ol>
    </Section>
  );
}
