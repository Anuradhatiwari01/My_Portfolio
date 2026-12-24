import type { Metric } from '@/types';

export interface BarListProps {
  title: string;
  items: Metric[];
  /** Turn off when items overlap, so they are not parts of one total. */
  showShare?: boolean;
}

/** Horizontal bars with the count written beside each one. */
export function BarList({ title, items, showShare = true }: BarListProps) {
  const total = items.reduce((sum, item) => sum + item.value, 0);
  const max = Math.max(...items.map((item) => item.value));

  return (
    <div>
      <h4 className="text-heading mb-3 text-sm">{title}</h4>
      <ul className="space-y-3">
        {items.map((item) => (
          <li key={item.label}>
            <div className="flex justify-between gap-3 font-mono text-sm">
              <span>{item.label}</span>
              <span className="text-heading tabular-nums">
                {item.value}
                {showShare && ` · ${Math.round((item.value / total) * 100)}%`}
              </span>
            </div>
            <div className="bg-border/60 mt-1 h-2 rounded-r-sm" aria-hidden="true">
              <div
                className="bg-accent h-full rounded-r-sm"
                style={{ width: `${(item.value / max) * 100}%` }}
              />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
