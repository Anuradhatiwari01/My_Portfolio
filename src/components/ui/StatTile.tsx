/** A big typewriter-style number with a pixel label. */
export function StatTile({ value, label }: { value: number | string; label: string }) {
  return (
    <div className="flex flex-col">
      <span className="text-heading font-mono text-3xl font-bold tabular-nums">{value}</span>
      <span className="hud text-muted mt-1 text-xs leading-relaxed">{label}</span>
    </div>
  );
}
