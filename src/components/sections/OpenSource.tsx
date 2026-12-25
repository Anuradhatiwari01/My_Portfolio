import { Card, Section } from '@/components/ui';
import { MERGED_PR_COUNT, OPEN_SOURCE } from '@/data/openSource';
import { EXTERNAL_LINK } from '@/lib/externalLink';

export function OpenSource() {
  return (
    <Section
      id="open-source"
      eyebrow="Open Source"
      title={`${MERGED_PR_COUNT} merged pull requests`}
      description="Fixes and features merged into open-source, team and private repositories."
    >
      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-2">
        {OPEN_SOURCE.map((repo) => (
          <Card key={repo.name} padding="lg" className="flex flex-col gap-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-xl">
                <a href={repo.url} {...EXTERNAL_LINK} className="hover:text-accent">
                  {repo.name}
                </a>
              </h3>
              <span className="hud text-accent text-xs tabular-nums">{repo.summary}</span>
            </div>
            <p className="text-body max-w-[75ch] text-sm">{repo.description}</p>

            <ul className="divide-border border-border divide-y border-t">
              {repo.pullRequests.map((pr) => (
                <li key={pr.number}>
                  <a
                    href={`${repo.url}/pull/${pr.number}`}
                    {...EXTERNAL_LINK}
                    className="text-body hover:text-accent flex gap-3 py-2.5 text-sm"
                  >
                    <span className="text-muted shrink-0 tabular-nums">#{pr.number}</span>
                    {pr.title}
                  </a>
                </li>
              ))}
            </ul>

            {repo.openUrl && (
              <div className="border-border border-t pt-3">
                <a
                  href={repo.openUrl}
                  {...EXTERNAL_LINK}
                  className="text-accent hover:text-accent-hover text-sm font-medium"
                >
                  See pull requests in review
                </a>
              </div>
            )}
          </Card>
        ))}
      </div>
    </Section>
  );
}
