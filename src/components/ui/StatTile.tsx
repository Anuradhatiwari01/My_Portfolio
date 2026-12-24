/** A big typewriter-style number with a short label. */
export function StatTile({ value, label }: { value: number | string; label: string }) {
  return (
    <div className="flex flex-col">
      <span className="text-heading font-mono text-3xl font-bold">{value}</span>
      <span className="text-muted text-xs">{label}</span>
    </div>
  );
}
