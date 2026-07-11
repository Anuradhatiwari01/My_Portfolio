import { cn } from '@/lib/cn';

export interface FilterTabsProps<T extends string> {
  options: T[];
  active: T;
  onChange: (value: T) => void;
  className?: string;
}

/**
 * Generic pill-tab filter — not specific to projects. Reusable anywhere a
 * section needs a single-select filter bar (this section's category
 * filter today; Writing's topic filter or similar later).
 */
export function FilterTabs<T extends string>({
  options,
  active,
  onChange,
  className,
}: FilterTabsProps<T>) {
  return (
    <div role="tablist" className={cn('flex flex-wrap items-center gap-2.5', className)}>
      {options.map((option) => {
        const isActive = option === active;
        return (
          <button
            key={option}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(option)}
            className={cn(
              'rounded-full border px-4 py-2 text-sm font-medium transition-colors duration-150',
              isActive
                ? 'border-accent bg-accent text-white'
                : 'border-border bg-surface text-body hover:border-accent/40 hover:text-heading',
            )}
          >
            {option}
          </button>
        );
      })}
    </div>
  );
}
