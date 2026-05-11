import { useState } from 'react';
import { toast } from 'sonner';
import type { CartItem as CartItemType } from '../types';
import { useCartContext } from '../context/CartContext';
import { formatPrice } from '../lib/format';
import { QuantityControl } from './QuantityControl';
import { ConfirmDialog } from './ConfirmDialog';

interface CartItemProps {
  item: CartItemType;
}

export function CartItem({ item }: CartItemProps) {
  const { removeItem, incrementQuantity, setQuantity } = useCartContext();
  const [confirmOpen, setConfirmOpen] = useState(false);

  function handleRemove() {
    removeItem(item.product.id);
    toast(`Removed from cart`, { description: item.product.name });
    setConfirmOpen(false);
  }

  return (
    <>
      <div className="flex items-start gap-3 py-4 border-b border-gray-100 last:border-0">
        {/* Product thumbnail */}
        <div className="h-14 w-14 shrink-0 overflow-hidden bg-gray-100">
          <img
            src={item.product.image}
            alt={item.product.name}
            className="h-full w-full object-cover"
          />
        </div>

        <div className="flex flex-1 flex-col gap-0.5 min-w-0">
          <p className="text-sm font-medium text-gray-900 truncate">
            {item.product.name}
          </p>
          <p className="text-xs text-gray-400">{item.product.category}</p>
          <div className="flex items-center justify-between gap-2 mt-2">
            <QuantityControl
              quantity={item.quantity}
              onIncrement={() => incrementQuantity(item.product.id, 1)}
              onDecrement={() => incrementQuantity(item.product.id, -1)}
              onSetQuantity={(qty) => setQuantity(item.product.id, qty)}
            />
            <p className="text-sm font-bold text-gray-900 shrink-0">
              {formatPrice(item.product.price * item.quantity)}
            </p>
          </div>
        </div>

        {/* Remove button */}
        <button
          type="button"
          onClick={() => setConfirmOpen(true)}
          aria-label={`Remove ${item.product.name}`}
          className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-gray-300 hover:bg-gray-100 hover:text-gray-600 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-400"
        >
          <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
            <path
              fillRule="evenodd"
              d="M8.75 1A2.75 2.75 0 0 0 6 3.75v.443c-.795.077-1.584.176-2.365.298a.75.75 0 1 0 .23 1.482l.149-.022.841 10.518A2.75 2.75 0 0 0 7.596 19h4.807a2.75 2.75 0 0 0 2.742-2.53l.841-10.52.149.023a.75.75 0 0 0 .23-1.482A41.03 41.03 0 0 0 14 4.193V3.75A2.75 2.75 0 0 0 11.25 1h-2.5ZM10 4c.84 0 1.673.025 2.5.075V3.75c0-.69-.56-1.25-1.25-1.25h-2.5c-.69 0-1.25.56-1.25 1.25v.325C8.327 4.025 9.16 4 10 4ZM8.58 7.72a.75.75 0 0 0-1.5.06l.3 7.5a.75.75 0 1 0 1.5-.06l-.3-7.5Zm4.34.06a.75.75 0 1 0-1.5-.06l-.3 7.5a.75.75 0 1 0 1.5.06l.3-7.5Z"
              clipRule="evenodd"
            />
          </svg>
        </button>
      </div>

      <ConfirmDialog
        open={confirmOpen}
        title="Remove item?"
        description={`Remove "${item.product.name}" from your cart?`}
        confirmLabel="Remove"
        variant="danger"
        onConfirm={handleRemove}
        onCancel={() => setConfirmOpen(false)}
      />
    </>
  );
}
