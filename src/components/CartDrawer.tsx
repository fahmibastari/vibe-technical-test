import { useState, useEffect, useRef } from 'react';
import { toast } from 'sonner';
import { useCartContext } from '../context/CartContext';
import { formatPrice } from '../lib/format';
import { CartItem } from './CartItem';
import { ConfirmDialog } from './ConfirmDialog';

export function CartDrawer() {
  const { items, totalQuantity, totalPrice, clearCart, isOpen, closeCart } =
    useCartContext();
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [checkoutLoading, setCheckoutLoading] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);

  // Focus close button when drawer opens
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => closeRef.current?.focus(), 50);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  // Close drawer on ESC
  useEffect(() => {
    if (!isOpen) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !checkoutOpen) closeCart();
    };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [isOpen, closeCart, checkoutOpen]);

  function handleCheckoutConfirm() {
    setCheckoutLoading(true);
    // Simulate 1.5s checkout API call
    setTimeout(() => {
      clearCart();
      setCheckoutLoading(false);
      setCheckoutOpen(false);
      closeCart();
      toast.success('Order placed!', {
        description: 'Thank you for your purchase.',
        duration: 4000,
      });
    }, 1500);
  }

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 z-40 bg-black/40 backdrop-blur-sm transition-opacity duration-300 ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={closeCart}
        aria-hidden="true"
      />

      {/* Drawer panel */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Shopping cart"
        className={`fixed inset-y-0 right-0 z-50 flex w-full flex-col bg-white shadow-2xl transition-transform duration-300 ease-in-out sm:max-w-md ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-gray-200 px-5 py-4">
          <div>
            <h2 className="text-base font-bold tracking-tight text-gray-900">
              Your Cart
            </h2>
            {totalQuantity > 0 && (
              <p className="text-xs text-gray-400">
                {totalQuantity} item{totalQuantity !== 1 ? 's' : ''}
              </p>
            )}
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={closeCart}
            aria-label="Close cart"
            className="flex h-8 w-8 items-center justify-center rounded-full text-gray-400 hover:bg-gray-100 hover:text-gray-600 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-400"
          >
            <svg
              className="h-5 w-5"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path d="M6.28 5.22a.75.75 0 0 0-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 1 0 1.06 1.06L10 11.06l3.72 3.72a.75.75 0 1 0 1.06-1.06L11.06 10l3.72-3.72a.75.75 0 0 0-1.06-1.06L10 8.94 6.28 5.22Z" />
            </svg>
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-5">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full gap-3 text-center py-16">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gray-100 text-3xl">
                🛒
              </div>
              <p className="text-sm font-semibold text-gray-800">
                Your cart is empty
              </p>
              <p className="text-xs text-gray-400">
                Add products to get started
              </p>
            </div>
          ) : (
            items.map((item) => <CartItem key={item.product.id} item={item} />)
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-gray-200 px-5 py-5 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-500">Subtotal</span>
              <span className="text-lg font-bold text-gray-900">
                {formatPrice(totalPrice)}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setCheckoutOpen(true)}
              className="w-full rounded-md bg-gray-900 py-3 text-sm font-semibold text-white hover:bg-gray-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-900 transition-colors"
            >
              Checkout
            </button>
          </div>
        )}
      </div>

      {/* Checkout confirm dialog */}
      <ConfirmDialog
        open={checkoutOpen}
        title="Place your order?"
        description={`${totalQuantity} item${totalQuantity !== 1 ? 's' : ''} — total ${formatPrice(totalPrice)}`}
        confirmLabel="Place Order"
        cancelLabel="Cancel"
        variant="primary"
        loading={checkoutLoading}
        onConfirm={handleCheckoutConfirm}
        onCancel={() => !checkoutLoading && setCheckoutOpen(false)}
      />
    </>
  );
}
