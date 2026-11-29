export default function LibrarySkeleton() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3 text-sm text-neutral-400">
        <span className="h-4 w-4 animate-spin rounded-full border-2 border-[#ccff00] border-t-transparent" />
        <span>Loading workout library...</span>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, idx) => (
          <div
            key={idx}
            className="animate-pulse rounded-xl border border-neutral-800 bg-neutral-900/70 p-4 space-y-4"
          >
            <div className="h-44 w-full rounded-lg bg-neutral-800" />
            <div className="flex gap-2">
              <div className="h-5 w-16 rounded-full bg-neutral-800" />
              <div className="h-5 w-14 rounded-full bg-neutral-800" />
            </div>
            <div className="h-6 w-3/4 rounded bg-neutral-800" />
            <div className="h-4 w-1/2 rounded bg-neutral-800" />
            <div className="h-4 w-full rounded bg-neutral-800" />
          </div>
        ))}
      </div>
    </div>
  );
}