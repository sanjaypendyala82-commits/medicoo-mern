export function Spinner({ className = '' }) {
  return (
    <div className={`flex items-center justify-center py-16 ${className}`}>
      <div className="w-8 h-8 border-2 border-line border-t-oxblood rounded-full animate-spin" />
    </div>
  );
}

export function CardSkeleton() {
  return (
    <div className="rounded-2xl border border-line overflow-hidden animate-pulse">
      <div className="h-44 bg-line" />
      <div className="p-5 space-y-3">
        <div className="h-4 bg-line rounded w-2/3" />
        <div className="h-3 bg-line rounded w-full" />
        <div className="h-3 bg-line rounded w-5/6" />
      </div>
    </div>
  );
}

export function ErrorState({ message = 'Something went wrong.', onRetry }) {
  return (
    <div className="text-center py-16 px-4">
      <p className="text-ink font-medium mb-1">We couldn't load this content</p>
      <p className="text-sm text-ink-soft mb-4">{message}</p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="text-sm font-medium text-oxblood underline underline-offset-2"
        >
          Try again
        </button>
      )}
    </div>
  );
}

export function EmptyState({ title = 'Nothing here yet', description }) {
  return (
    <div className="text-center py-16 px-4">
      <p className="text-ink font-medium mb-1">{title}</p>
      {description && <p className="text-sm text-ink-soft">{description}</p>}
    </div>
  );
}
