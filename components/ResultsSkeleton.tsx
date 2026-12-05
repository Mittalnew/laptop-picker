export default function ResultsSkeleton() {
  return (
    <div
      className="flex h-full min-h-0 w-full"
      aria-busy="true"
      aria-label="Loading"
    >
      <div className="hidden w-72 shrink-0 border-r border-slate-200 bg-white p-4 lg:block">
        <div className="h-full animate-pulse rounded-xl bg-slate-200" />
      </div>
      <div className="flex min-h-0 flex-1 flex-col">
        <div className="h-14 shrink-0 animate-pulse border-b border-slate-200 bg-slate-100" />
        <div className="grid flex-1 grid-cols-1 gap-4 overflow-hidden p-4 xl:grid-cols-2">
          {[1, 2, 3, 4].map((item) => (
            <div key={item} className="h-56 animate-pulse rounded-2xl bg-slate-200" />
          ))}
        </div>
      </div>
    </div>
  );
}
