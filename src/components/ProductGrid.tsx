import { useState, useEffect, useMemo } from 'react';
import { PRODUCTS } from '../data/products';
import { useDebounce } from '../hooks/useDebounce';
import { ProductCard } from './ProductCard';
import { ProductSkeleton } from './ProductSkeleton';
import { EmptyState } from './EmptyState';

interface ProductGridProps {
  search: string;
}

export function ProductGrid({ search }: ProductGridProps) {
  const [isLoading, setIsLoading] = useState(true);
  const debouncedSearch = useDebounce(search, 250);

  // Simulate 1.5s initial load
  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  const filtered = useMemo(() => {
    const q = debouncedSearch.trim().toLowerCase();
    if (!q) return PRODUCTS;
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
    );
  }, [debouncedSearch]);

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <ProductSkeleton key={i} />
        ))}
      </div>
    );
  }

  return (
    <>
      {debouncedSearch && (
        <p className="mb-4 text-sm text-slate-500">
          {filtered.length === 0
            ? 'No results'
            : `${filtered.length} result${filtered.length !== 1 ? 's' : ''} for "${debouncedSearch}"`}
        </p>
      )}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filtered.length === 0 ? (
          <EmptyState query={debouncedSearch} />
        ) : (
          filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))
        )}
      </div>
    </>
  );
}
