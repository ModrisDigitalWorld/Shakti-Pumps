/** Grey placeholder shown while a products page / filter result is loading. */
export default function Loading() {
  return (
    <div aria-busy="true" aria-label="Loading products">
      <div className="bg-brand-900">
        <div className="container-x py-14 sm:py-20">
          <div className="h-3 w-24 animate-pulse rounded bg-white/20" />
          <div className="mt-4 h-9 w-2/3 max-w-xl animate-pulse rounded bg-white/20" />
        </div>
      </div>
      <div className="container-x grid gap-8 py-10 lg:grid-cols-[17rem_1fr]">
        <div className="hidden h-96 animate-pulse rounded-xl bg-surface lg:block" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="overflow-hidden rounded-md border border-line">
              <div className="aspect-[4/3] animate-pulse bg-surface" />
              <div className="space-y-3 p-5">
                <div className="h-3 w-1/3 animate-pulse rounded bg-surface" />
                <div className="h-5 w-3/4 animate-pulse rounded bg-surface" />
                <div className="h-3 w-full animate-pulse rounded bg-surface" />
                <div className="h-9 w-full animate-pulse rounded bg-surface" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}