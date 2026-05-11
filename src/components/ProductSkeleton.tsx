export function ProductSkeleton() {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 animate-pulse">
      <div className="mb-4 h-40 rounded-xl bg-slate-100" />
      <div className="mb-2 h-4 w-2/3 rounded bg-slate-100" />
      <div className="mb-4 h-3 w-1/3 rounded bg-slate-100" />
      <div className="mb-4 h-6 w-1/2 rounded bg-slate-100" />
      <div className="h-10 rounded-xl bg-slate-100" />
    </div>
  );
}
