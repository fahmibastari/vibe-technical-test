import { PRODUCTS } from '../data/products';

const CATEGORIES = ['All', ...Array.from(new Set(PRODUCTS.map((p) => p.category)))];

interface CategoryNavProps {
  active: string;
  onSelect: (category: string) => void;
}

export function CategoryNav({ active, onSelect }: CategoryNavProps) {
  return (
    <div className="border-b border-gray-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ul className="flex overflow-x-auto" style={{ scrollbarWidth: 'none' }}>
          {CATEGORIES.map((cat) => (
            <li key={cat} className="shrink-0">
              <button
                type="button"
                onClick={() => onSelect(cat)}
                className={`block px-4 py-3 text-sm transition-colors border-b-2 ${
                  active === cat
                    ? 'border-gray-900 font-semibold text-gray-900'
                    : 'border-transparent font-medium text-gray-500 hover:text-gray-800'
                }`}
              >
                {cat}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
