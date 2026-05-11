import { useState, useMemo, useEffect, useCallback } from 'react';
import type { Product, CartItem } from '../types';

const STORAGE_KEY = 'shopcart_items';

function loadFromStorage(): CartItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as CartItem[]) : [];
  } catch {
    return [];
  }
}

function saveToStorage(items: CartItem[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    // storage quota exceeded or unavailable — silently ignore
  }
}

export function useCart() {
  const [items, setItems] = useState<CartItem[]>(loadFromStorage);

  useEffect(() => {
    saveToStorage(items);
  }, [items]);

  const totalQuantity = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const totalPrice = useMemo(
    () => items.reduce((sum, item) => sum + item.product.price * item.quantity, 0),
    [items]
  );

  const addItem = useCallback((product: Product) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.product.id === product.id);
      if (existing) {
        return prev.map((i) =>
          i.product.id === product.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
  }, []);

  const removeItem = useCallback((productId: number) => {
    setItems((prev) => prev.filter((i) => i.product.id !== productId));
  }, []);

  const setQuantity = useCallback((productId: number, qty: number) => {
    const clamped = Math.max(1, Math.round(qty));
    setItems((prev) =>
      prev.map((i) =>
        i.product.id === productId ? { ...i, quantity: clamped } : i
      )
    );
  }, []);

  const incrementQuantity = useCallback((productId: number, by = 1) => {
    setItems((prev) =>
      prev.map((i) => {
        if (i.product.id !== productId) return i;
        const next = i.quantity + by;
        return next < 1 ? i : { ...i, quantity: next };
      })
    );
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const isInCart = useCallback(
    (productId: number) => items.some((i) => i.product.id === productId),
    [items]
  );

  return {
    items,
    totalQuantity,
    totalPrice,
    addItem,
    removeItem,
    setQuantity,
    incrementQuantity,
    clearCart,
    isInCart,
  };
}

export type UseCartReturn = ReturnType<typeof useCart>;
