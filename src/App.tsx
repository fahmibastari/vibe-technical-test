import { useState } from 'react';
import { CartProvider } from './context/CartContext';
import { Header } from './components/Header';
import { ProductGrid } from './components/ProductGrid';
import { CartDrawer } from './components/CartDrawer';

export default function App() {
  const [search, setSearch] = useState('');

  return (
    <CartProvider>
      <div className="min-h-screen bg-slate-50">
        <Header search={search} onSearchChange={setSearch} />
        <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="mb-6">
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">
              All Products
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              Free shipping on orders over NT$&nbsp;3,000
            </p>
          </div>
          <ProductGrid search={search} />
        </main>
        <CartDrawer />
      </div>
    </CartProvider>
  );
}
