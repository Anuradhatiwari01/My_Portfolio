const DAY_MS = 86_400_000;

/** Shade strength for 0, 1-2, 3-5, 6-11 and 12+ contributions in a day. */
const LEVELS = [
  'bg-border/60',
  'bg-accent/30',
  'bg-accent/55',
  'bg-accent/75',
  'bg-accent',
] as const;

const level = (count: number) => LEVELS[[1, 3, 6, 12].filter((min) => count >= min).length];

const format = (date: Date, options: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat('en-GB', { timeZone: 'UTC', ...options }).format(date);

export interface ContributionGraphProps {
  /** ISO date of the first count. Must be a Sunday so that columns are weeks. */
  start: string;
  counts: number[];
}

export function ContributionGraph({ start, counts }: ContributionGraphProps) {
  const days = counts.map((count, index) => ({
    count,
    date: new Date(Date.parse(start) + index * DAY_MS),
  }));

  const months = new Map<string, number>();
  for (const { date, count } of days) {
    const month = format(date, { month: 'short', year: 'numeric' });
    months.set(month, (months.get(month) ?? 0) + count);
  }

  return (
    <div>
      {/* Scrolls sideways on phones, starting at the newest week. */}
      <div className="overflow-x-auto pb-2 [direction:rtl]" tabIndex={0}>
        <div
          role="img"
          aria-label="Daily GitHub contributions for the past year. Monthly totals follow."
          className="mx-auto grid w-max grid-flow-col grid-rows-7 gap-[3px] [direction:ltr]"
        >
          {days.map(({ date, count }) => (
            <span
              key={date.getTime()}
              title={`${count} on ${format(date, { dateStyle: 'medium' })}`}
              className={`h-[11px] w-[11px] rounded-[2px] ${level(count)}`}
            />
          ))}
        </div>
      </div>

      <div
        className="mt-2 flex items-center justify-end gap-1 font-mono text-xs"
        aria-hidden="true"
      >
        Less
        {LEVELS.map((shade) => (
          <span key={shade} className={`h-[11px] w-[11px] rounded-[2px] ${shade}`} />
        ))}
        More
      </div>

      <details className="mt-3 font-mono text-sm">
        <summary className="text-accent cursor-pointer py-1">Monthly totals</summary>
        <dl className="mt-2 grid grid-cols-2 gap-x-8 gap-y-1 sm:grid-cols-4">
          {[...months].map(([month, total]) => (
            <div key={month} className="flex justify-between gap-3">
              <dt>{month}</dt>
              <dd className="text-heading tabular-nums">{total}</dd>
            </div>
          ))}
        </dl>
      </details>
    </div>
  );
}
