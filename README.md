# Greenrail POS — 3D Point of Sale System

A production-ready 3D POS system built with React, TypeScript, React Three Fiber, and Tailwind CSS. The POS features a dark neon 3D workspace with interactive product panels, a cart panel, a checkout terminal, and a full 2D mobile fallback.

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | React 18 + TypeScript |
| 3D Engine | React Three Fiber + Three.js + @react-three/drei |
| State Management | Zustand |
| Routing | React Router v7 |
| Styling | Tailwind CSS v3 (dark neon theme) |
| Build Tool | Vite 6 |

## Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

The app runs at `http://localhost:5173` by default.

## Project Structure

```
src/
├── models/          # TypeScript interfaces (Product, Cart, Order, Customer, etc.)
├── data/            # Mock data (products, categories, customers, orders)
├── stores/          # Zustand state stores
│   ├── cartStore.ts       — cart items, totals, discounts
│   ├── posStore.ts        — active view, category filter, search
│   ├── ordersStore.ts     — orders and receipts
│   ├── inventoryStore.ts  — products, categories, stock
│   └── customersStore.ts  — customer profiles
├── components/
│   ├── 3d/          # React Three Fiber components
│   │   ├── Scene3D.tsx           — main canvas, lighting, orbit controls
│   │   ├── ProductCard3D.tsx     — interactive 3D product panel
│   │   ├── CartStation3D.tsx     — 3D cart station visual
│   │   └── CheckoutTerminal3D.tsx — 3D checkout terminal
│   ├── ui/          # UI overlay components
│   │   ├── CartPanel.tsx         — right sidebar cart
│   │   ├── CheckoutModal.tsx     — payment flow modal
│   │   ├── ReceiptView.tsx       — post-payment receipt
│   │   ├── CategorySelector.tsx  — left sidebar categories
│   │   └── ProductSearch.tsx     — search + filter bar
│   └── layout/
│       ├── MainLayout.tsx        — desktop nav + layout
│       └── MobileLayout.tsx      — mobile 2D fallback
├── pages/
│   ├── LandingPage.tsx    — entry screen with neon branding
│   ├── POSWorkspace.tsx   — 3D POS workspace (main feature)
│   ├── OrdersPage.tsx     — order history + details
│   ├── InventoryPage.tsx  — stock management
│   ├── CustomersPage.tsx  — customer profiles
│   └── SettingsPage.tsx   — app settings
├── hooks/
│   └── useMobile.ts       — responsive breakpoint hook
└── utils/
    └── format.ts          — currency formatting, ID generation
```

## POS Workflow

1. Enter from the landing page → **POS Workspace**
2. Select a category (left sidebar) or search for products
3. Click a product card in the 3D scene to add it to the cart
4. Adjust quantities, apply per-item discounts, or apply a global discount
5. Click **Checkout** to open the payment modal
6. Select payment method: **Cash**, **Card**, **Crypto**, or **Credits**
7. Confirm payment → receipt is generated, inventory is updated, order is saved
8. Click **New Sale** to reset the cart

## Features

- **3D workspace** — dark neon scene with interactive product panels, neon lighting, star field, and grid floor
- **Product catalog** — 18 products across 6 categories with search and filter
- **Shopping cart** — real-time totals, per-item discounts, global discount, tax calculation
- **Checkout flow** — 4 payment methods with appropriate UX for each
- **Receipt generation** — order summary with itemised receipt view
- **Orders** — full order history with status and detail view
- **Inventory** — stock levels, low-stock indicators, and adjustment controls
- **Customers** — customer profiles with credits, spend history, and order count
- **Settings** — configurable store settings
- **Mobile fallback** — responsive 2D layout for screens under 768 px

## Payment Methods

| Method | Status |
|---|---|
| Cash | ✅ Change calculation included |
| Card | 🔲 Terminal placeholder (future integration) |
| Crypto | 🔲 QR placeholder (future integration) |
| Credits | ✅ Customer credit balance check |

> No real payment integration is included. All payment flows are mock/placeholder and safe for demo use.

## Extending the App

### Adding a Real Backend
Replace the Zustand stores' mock data with API calls. Each store already mirrors a clean REST resource:
- `GET /products`, `POST /orders`, `PATCH /inventory/:id`, etc.

### Adding Real Payments
Swap the placeholder payment sections in `CheckoutModal.tsx` with your payment provider SDK (Stripe, Square, etc.).

### Adding More Products / Categories
Edit `src/data/mockData.ts` — no code changes needed elsewhere.

### Adding Authentication
Wrap the router in an auth provider and redirect unauthenticated users away from protected routes.

## Environment Variables

No environment variables are required to run in mock-data mode.

When you add a real backend, create a `.env` file (already git-ignored):

```env
VITE_API_URL=https://your-api.example.com
```

## License

MIT
