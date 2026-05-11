import { useState } from 'react';
import { CartProvider } from './context/CartContext';
import { Header } from './components/Header';
import { CategoryNav } from './components/CategoryNav';
import { ProductGrid } from './components/ProductGrid';
import { CartDrawer } from './components/CartDrawer';

export default function App() {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  function handleCategorySelect(cat: string) {
    setActiveCategory(cat);
    setSearch('');
  }

  return (
    <CartProvider>
      <div className="min-h-screen bg-white">
        {/* Sticky top nav block — header + category tabs together */}
        <div className="sticky top-0 z-30">
          <Header search={search} onSearchChange={setSearch} />
          <CategoryNav active={activeCategory} onSelect={handleCategorySelect} />
        </div>

        <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          {/* Section heading — mirrors "Hot Items >" from the reference */}
          <div className="mb-5 flex items-center gap-1">
            <h2 className="text-base font-bold text-gray-900">
              {activeCategory === 'All' ? 'All Products' : activeCategory}
            </h2>
            <svg
              className="h-4 w-4 text-gray-500"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path
                fillRule="evenodd"
                d="M8.22 5.22a.75.75 0 0 1 1.06 0l4.25 4.25a.75.75 0 0 1 0 1.06l-4.25 4.25a.75.75 0 0 1-1.06-1.06L11.94 10 8.22 6.28a.75.75 0 0 1 0-1.06Z"
                clipRule="evenodd"
              />
            </svg>
          </div>

          <ProductGrid search={search} activeCategory={activeCategory} />
        </main>

        <CartDrawer />
      </div>
    </CartProvider>
  );
}
