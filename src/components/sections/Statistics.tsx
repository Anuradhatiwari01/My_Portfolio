import { FiArrowUpRight } from 'react-icons/fi';
import { BarList, Button, Card, ContributionGraph, Section, StatTile } from '@/components/ui';
import {
  CODEFORCES_URL,
  DSA_PLATFORMS,
  GITHUB_STATS,
  LEETCODE_TOPICS,
  STATS_DATE,
} from '@/data/stats';
import { SITE } from '@/constants/site';
import { EXTERNAL_LINK } from '@/lib/externalLink';

const TOTAL_SOLVED = DSA_PLATFORMS.reduce((sum, platform) => sum + platform.solved, 0);

function ProfileButton({ href, label }: { href: string; label: string }) {
  return (
    <Button
      variant="secondary"
      size="sm"
      icon={<FiArrowUpRight />}
      href={href}
      className="self-start"
      {...EXTERNAL_LINK}
    >
      {label}
    </Button>
  );
}

export function Statistics() {
  return (
    <Section
      id="stats"
      eyebrow="Stats"
      title={`${TOTAL_SOLVED} DSA problems solved`}
      description={`Including the 45-Day SDE Sheet Challenge. Figures as of ${STATS_DATE}.`}
    >
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {DSA_PLATFORMS.map((platform) => (
          <Card key={platform.name} padding="lg" className="flex flex-col gap-6">
            <div className="flex items-end justify-between gap-3">
              <h3 className="text-xl">{platform.name}</h3>
              <StatTile value={platform.solved} label="solved" />
            </div>
            <div className="border-border flex flex-wrap gap-x-8 gap-y-3 border-y py-4">
              {platform.difficulty.map((item) => (
                <StatTile key={item.label} value={item.value} label={item.label} />
              ))}
            </div>
            <BarList title="Languages used" items={platform.languages} />
            <p className="text-muted mt-auto font-mono text-sm">{platform.note}</p>
            <ProfileButton href={platform.href} label={`${platform.name} profile`} />
          </Card>
        ))}

        <Card padding="lg" className="flex flex-col gap-6 md:col-span-2">
          <BarList
            title="Top LeetCode topics (problems solved)"
            items={LEETCODE_TOPICS}
            showShare={false}
          />
          <ProfileButton href={CODEFORCES_URL} label="Codeforces profile" />
        </Card>

        <Card padding="lg" className="flex min-w-0 flex-col gap-6 md:col-span-2">
          <h3 className="text-xl">GitHub, past year</h3>
          <div className="flex flex-wrap gap-x-10 gap-y-3">
            <StatTile value={GITHUB_STATS.contributions} label="contributions" />
            <StatTile value={GITHUB_STATS.activeDays} label="active days" />
            <StatTile value={GITHUB_STATS.bestDay} label="most in a day" />
            <StatTile value={GITHUB_STATS.repositories} label="repositories" />
          </div>
          <ContributionGraph {...GITHUB_STATS.calendar} />
          <BarList title="Main language of my repositories" items={GITHUB_STATS.languages} />
          <ProfileButton href={SITE.githubUrl} label="GitHub profile" />
        </Card>
      </div>
    </Section>
  );
}
