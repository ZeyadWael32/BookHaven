import BookCardSkeleton from "./BookCardSkeleton";

interface Props {
  count?: number;
  compact?: boolean;
  className?: string;
}

// recommended section skeleton for loading state as initial implementation
export default function BookGridSkeleton({
  count = 4,
  compact = false,
  className = "",
}: Props) {
  return (
    <div className={className}>
      {Array.from({ length: count }, (_, i) => (
        <BookCardSkeleton key={i} compact={compact} />
      ))}
    </div>
  );
}
