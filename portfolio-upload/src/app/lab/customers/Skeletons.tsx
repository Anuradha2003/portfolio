// Fallbacks that are part of the prerendered shell, shown until the real UI streams in.

export function FiltersSkeleton() {
  return (
    <div aria-hidden="true" className="flex flex-wrap items-end gap-3">
      <div className="flex min-w-48 flex-1 flex-col gap-1.5">
        <span className="text-xs font-medium text-ink-soft">Search</span>
        <div className="h-10 rounded-lg border border-line bg-card" />
      </div>
      <div className="flex flex-col gap-1.5">
        <span className="text-xs font-medium text-ink-soft">Status</span>
        <div className="h-10 w-36 rounded-lg border border-line bg-card" />
      </div>
      <div className="flex flex-col gap-1.5">
        <span className="text-xs font-medium text-ink-soft">Plan</span>
        <div className="h-10 w-32 rounded-lg border border-line bg-card" />
      </div>
    </div>
  );
}

export function TableSkeleton() {
  return (
    <div className="mt-6">
      <p role="status" className="sr-only">
        Loading customers…
      </p>
      <div aria-hidden="true">
        <div className="h-5 w-64 animate-pulse rounded bg-line motion-reduce:animate-none" />
        <div className="mt-3 overflow-hidden rounded-xl border border-line bg-card">
          {Array.from({ length: 10 }, (_, i) => (
            <div key={i} className="flex items-center gap-4 border-b border-line px-4 py-4 last:border-b-0">
              <div className="h-4 w-40 animate-pulse rounded bg-line motion-reduce:animate-none" />
              <div className="hidden h-4 w-28 animate-pulse rounded bg-line motion-reduce:animate-none sm:block" />
              <div className="h-4 w-16 animate-pulse rounded-full bg-line motion-reduce:animate-none" />
              <div className="ml-auto h-4 w-20 animate-pulse rounded bg-line motion-reduce:animate-none" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
