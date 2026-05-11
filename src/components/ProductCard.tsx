import { useState } from 'react';
import { toast } from 'sonner';
import type { Product } from '../types';
import { useCartContext } from '../context/CartContext';
import { formatPrice } from '../lib/format';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addItem, isInCart } = useCartContext();
  const inCart = isInCart(product.id);
  const [imgError, setImgError] = useState(false);

  function handleAdd() {
    addItem(product);
    toast.success('Added to cart', {
      description: product.name,
      duration: 2000,
    });
  }

  return (
    <article className="group cursor-default">
      {/* Image area */}
      <div className="relative aspect-square overflow-hidden bg-gray-100">
        {imgError ? (
          <div className="flex h-full items-center justify-center text-4xl text-gray-300">
            <svg className="h-12 w-12" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="m2.25 15.75 5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 0 0 1.5-1.5V6a1.5 1.5 0 0 0-1.5-1.5H3.75A1.5 1.5 0 0 0 2.25 6v12a1.5 1.5 0 0 0 1.5 1.5Zm10.5-11.25h.008v.008h-.008V8.25Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" />
            </svg>
          </div>
        ) : (
          <img
            src={product.image}
            alt={product.name}
            onError={() => setImgError(true)}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        )}

        {/* "In Cart" badge — top left, mirrors the discount badge in the reference */}
        {inCart && (
          <span className="absolute left-2 top-2 rounded bg-gray-900 px-1.5 py-0.5 text-[11px] font-semibold text-white leading-none">
            In Cart
          </span>
        )}

        {/* Add to cart button — bottom right, mirrors the heart button in the reference */}
        <button
          type="button"
          onClick={handleAdd}
          aria-label={`Add ${product.name} to cart`}
          className="absolute bottom-2 right-2 flex h-8 w-8 items-center justify-center rounded-full bg-white shadow-md text-gray-600 hover:bg-gray-900 hover:text-white transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-900"
        >
          <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
            <path d="M10.75 4.75a.75.75 0 0 0-1.5 0v4.5h-4.5a.75.75 0 0 0 0 1.5h4.5v4.5a.75.75 0 0 0 1.5 0v-4.5h4.5a.75.75 0 0 0 0-1.5h-4.5v-4.5Z" />
          </svg>
        </button>
      </div>

      {/* Info — compact, like the reference */}
      <div className="mt-2 px-0.5">
        <p className="truncate text-sm font-medium text-gray-900">{product.name}</p>
        <p className="text-xs text-gray-400">{product.category}</p>
        <p className="mt-0.5 text-sm font-bold text-gray-900">{formatPrice(product.price)}</p>
      </div>
    </article>
  );
}
