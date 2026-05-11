import { useState, useEffect, useMemo } from 'react';
import { PRODUCTS } from '../data/products';
import { useDebounce } from '../hooks/useDebounce';
import { ProductCard } from './ProductCard';
import { ProductSkeleton } from './ProductSkeleton';
import { EmptyState } from './EmptyState';

interface ProductGridProps {
  search: string;
  activeCategory: string;
}

export function ProductGrid({ search, activeCategory }: ProductGridProps) {
  const [isLoading, setIsLoading] = useState(true);
  const debouncedSearch = useDebounce(search, 250);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  const filtered = useMemo(() => {
    const q = debouncedSearch.trim().toLowerCase();
    return PRODUCTS.filter((p) => {
      const matchesCategory =
        activeCategory === 'All' || p.category === activeCategory;
      const matchesSearch =
        !q || p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [debouncedSearch, activeCategory]);

  if (isLoading) {
    return (
      <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
        {Array.from({ length: 10 }).map((_, i) => (
          <ProductSkeleton key={i} />
        ))}
      </div>
    );
  }

  return (
    <>
      {debouncedSearch && filtered.length > 0 && (
        <p className="mb-4 text-xs text-gray-400">
          {filtered.length} result{filtered.length !== 1 ? 's' : ''} for &ldquo;{debouncedSearch}&rdquo;
        </p>
      )}
      <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
        {filtered.length === 0 ? (
          <EmptyState query={debouncedSearch || activeCategory} />
        ) : (
          filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))
        )}
      </div>
    </>
  );
}
