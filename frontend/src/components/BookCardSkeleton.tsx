export default function BookCardSkeleton({
  compact = false,
}: {
  compact?: boolean;
}) {
  return (
    <div
      className={`animate-pulse rounded-2xl border border-gold/20 bg-card p-4 shadow-sm ${
        compact ? "flex items-start gap-4" : "flex flex-col"
      }`}
    >
      <div
        className={`aspect-2/3 shrink-0 rounded-md bg-ink/10 ${compact ? "w-20" : "mx-auto w-36"}`}
      />
      <div
        className={`space-y-2 ${compact ? "min-w-0 flex-1" : "mt-4 w-full"}`}
      >
        <div className="h-5 w-3/4 rounded bg-ink/10" />
        <div className="h-4 w-1/2 rounded bg-ink/10" />
        <div className="h-5 w-1/4 rounded bg-ink/10" />
      </div>
    </div>
  );
}
