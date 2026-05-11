import { useState, useEffect } from 'react';
import { useCartContext } from '../context/CartContext';

interface QuantityControlProps {
  productId: number;
  quantity: number;
}

export function QuantityControl({ productId, quantity }: QuantityControlProps) {
  const { incrementQuantity, setQuantity } = useCartContext();
  const [inputVal, setInputVal] = useState(String(quantity));

  // Keep local input value in sync when quantity changes externally
  useEffect(() => {
    setInputVal(String(quantity));
  }, [quantity]);

  function handleDecrement() {
    if (quantity > 1) incrementQuantity(productId, -1);
  }

  function handleIncrement() {
    incrementQuantity(productId, 1);
  }

  function handleInputChange(e: React.ChangeEvent<HTMLInputElement>) {
    setInputVal(e.target.value);
  }

  function commitInput() {
    const parsed = parseInt(inputVal, 10);
    if (!isNaN(parsed) && parsed >= 1) {
      setQuantity(productId, parsed);
    } else {
      // Reset to current quantity on invalid input
      setInputVal(String(quantity));
    }
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Enter') {
      e.currentTarget.blur();
    }
  }

  return (
    <div className="flex items-center gap-1">
      <button
        type="button"
        onClick={handleDecrement}
        disabled={quantity <= 1}
        aria-label="Decrease quantity"
        className="flex h-7 w-7 items-center justify-center rounded-lg bg-slate-100 text-slate-600 hover:bg-slate-200 disabled:opacity-30 disabled:cursor-not-allowed transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
      >
        <svg className="h-3.5 w-3.5" viewBox="0 0 20 20" fill="currentColor">
          <path d="M4 10a.75.75 0 0 1 .75-.75h10.5a.75.75 0 0 1 0 1.5H4.75A.75.75 0 0 1 4 10Z" />
        </svg>
      </button>

      <input
        type="number"
        min={1}
        value={inputVal}
        onChange={handleInputChange}
        onBlur={commitInput}
        onKeyDown={handleKeyDown}
        aria-label="Quantity"
        className="h-7 w-12 rounded-lg border border-slate-200 bg-white text-center text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
      />

      <button
        type="button"
        onClick={handleIncrement}
        aria-label="Increase quantity"
        className="flex h-7 w-7 items-center justify-center rounded-lg bg-slate-100 text-slate-600 hover:bg-slate-200 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
      >
        <svg className="h-3.5 w-3.5" viewBox="0 0 20 20" fill="currentColor">
          <path d="M10.75 4.75a.75.75 0 0 0-1.5 0v4.5h-4.5a.75.75 0 0 0 0 1.5h4.5v4.5a.75.75 0 0 0 1.5 0v-4.5h4.5a.75.75 0 0 0 0-1.5h-4.5v-4.5Z" />
        </svg>
      </button>
    </div>
  );
}
