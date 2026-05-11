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

  function handleAdd() {
    addItem(product);
    toast.success(`Added to cart`, {
      description: product.name,
      duration: 2500,
    });
  }

  return (
    <article className="group flex flex-col rounded-2xl border border-slate-200 bg-white shadow-sm hover:shadow-md transition-shadow duration-200 overflow-hidden">
      {/* Product image placeholder */}
      <div className="flex h-44 items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100 text-6xl select-none">
        {product.emoji}
      </div>

      <div className="flex flex-1 flex-col p-5">
        {/* Category badge */}
        <span className="mb-2 inline-block self-start rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-medium text-indigo-700">
          {product.category}
        </span>

        {/* Name */}
        <h3 className="text-base font-semibold text-slate-900 tracking-tight leading-snug">
          {product.name}
        </h3>

        {/* Price */}
        <p className="mt-1 text-xl font-bold text-slate-900">
          {formatPrice(product.price)}
        </p>

        {/* Add to cart */}
        <button
          type="button"
          onClick={handleAdd}
          className={`mt-auto pt-4 w-full rounded-xl py-2.5 text-sm font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
            inCart
              ? 'bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100'
              : 'bg-indigo-600 text-white hover:bg-indigo-700'
          }`}
        >
          {inCart ? '+ Add Another' : 'Add to Cart'}
        </button>
      </div>
    </article>
  );
}
