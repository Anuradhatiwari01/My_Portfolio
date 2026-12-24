import { DetailRow, Section, Tag } from '@/components/ui';
import { SKILLS } from '@/data/skills';

export function Skills() {
  return (
    <Section id="skills" eyebrow="Skills" title="What I work with">
      {SKILLS.map((group) => (
        <DetailRow key={group.label} label={group.label} className="py-6 last:border-b">
          <ul className="flex flex-wrap gap-2">
            {group.items.map((item) => (
              <li key={item}>
                <Tag className="text-sm">{item}</Tag>
              </li>
            ))}
          </ul>
        </DetailRow>
      ))}
    </Section>
  );
}
