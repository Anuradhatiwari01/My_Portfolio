/** A big terminal-style number with a short label. */
export function StatTile({ value, label }: { value: number | string; label: string }) {
  return (
    <div className="flex flex-col">
      <span className="text-heading font-terminal text-4xl leading-none">{value}</span>
      <span className="text-muted font-mono text-xs">{label}</span>
    </div>
  );
}
