export function ProductSkeleton() {
  return (
    <div className="animate-pulse">
      <div className="aspect-square rounded-none bg-gray-200" />
      <div className="mt-2 px-0.5 space-y-1.5">
        <div className="h-3.5 w-3/4 rounded bg-gray-200" />
        <div className="h-3 w-1/2 rounded bg-gray-200" />
        <div className="h-3.5 w-2/5 rounded bg-gray-200" />
      </div>
    </div>
  );
}
