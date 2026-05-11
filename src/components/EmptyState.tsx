interface EmptyStateProps {
  query: string;
}

export function EmptyState({ query }: EmptyStateProps) {
  return (
    <div className="col-span-full flex flex-col items-center justify-center py-24 text-center">
      <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-slate-100 text-3xl">
        🔍
      </div>
      <h3 className="text-lg font-semibold text-slate-900">No products found</h3>
      <p className="mt-1 text-sm text-slate-500">
        No results for{' '}
        <span className="font-medium text-slate-700">"{query}"</span>. Try a
        different keyword.
      </p>
    </div>
  );
}
