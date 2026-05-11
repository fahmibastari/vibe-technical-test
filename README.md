# ShopCart

A modern shopping cart application built with React, TypeScript, Tailwind CSS, and Vite. Refactored from a vanilla-JS/HTML prototype.

## Tech Stack

- **Vite 6** — fast dev server + optimised production builds
- **React 18** + **TypeScript** — component-driven UI with full type safety
- **Tailwind CSS v4** — utility-first styling, CSS-first config
- **sonner** — accessible toast notifications
- **localStorage** — cart persists across browser refreshes

## Features

| Feature | Details |
|---|---|
| Product catalogue | 8 tech products with category badges |
| Search | Debounced (250ms) live filter by name or category |
| Add to cart | Toast notification on every add; button changes state when item is in cart |
| Cart drawer | Slide-over panel with item count badge on the cart button |
| Quantity control | `−` button, direct number input (type any value, commit on blur/Enter), `+` button |
| Remove item | Trash icon opens a confirm dialog before removing |
| Checkout | Confirm dialog shows order summary; simulates 1.5s API call with loading spinner |
| Persistence | Cart state saved to `localStorage`; survives page reload |
| Responsive | 1 → 2 → 3 → 4 column grid; full-width drawer on mobile |

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Scripts

| Command | Purpose |
|---|---|
| `npm run dev` | Start Vite dev server |
| `npm run build` | TypeScript compile + Vite production build |
| `npm run preview` | Preview production build locally |

## Project Structure

```
src/
├── components/
│   ├── CartDrawer.tsx      # Slide-over cart panel
│   ├── CartItem.tsx        # Single cart row with quantity control + remove
│   ├── ConfirmDialog.tsx   # Reusable modal (remove item / checkout)
│   ├── EmptyState.tsx      # No-results state for search
│   ├── Header.tsx          # Sticky nav with logo, search, cart badge
│   ├── ProductCard.tsx     # Product tile with add-to-cart
│   ├── ProductGrid.tsx     # Responsive grid + skeleton loading
│   ├── ProductSkeleton.tsx # Animated skeleton card
│   ├── QuantityControl.tsx # − / input / + controls
│   └── SearchBar.tsx       # Search input with icon
├── context/
│   └── CartContext.tsx     # CartProvider + useCartContext()
├── data/
│   └── products.ts         # 8 mock products
├── hooks/
│   ├── useCart.ts          # Core cart logic + localStorage persistence
│   └── useDebounce.ts      # Generic debounce hook
├── lib/
│   └── format.ts           # formatPrice() helper
├── types.ts                # Product + CartItem interfaces
├── App.tsx
└── main.tsx
```
