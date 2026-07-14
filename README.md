# VAULT82

A frontend-only e-commerce demo for a limited-drop sneaker & streetwear marketplace, built with React + TypeScript + Vite.

There is no backend — all data (products, cart, wishlist, "live" activity) lives in the browser. Cart and wishlist persist via `localStorage`; everything else (live stock, viewer counts, notifications, order status) is simulated client-side with `setInterval`/`setTimeout` to feel real-time.

## Stack

- React 18 + TypeScript
- Vite
- React Router v6 (client-side routing)
- Bootstrap 5 (grid, forms, utilities)
- Font Awesome (icons)
- Custom "vault dial" design system (see `src/index.css`)

## Getting started

```bash
npm install
npm run dev
```

Then open the printed local URL (usually `http://localhost:5173`).

To build for production:

```bash
npm run build
npm run preview
```

## Pages / routes

| Route | Description |
|---|---|
| `/` | Home — hero drop countdown, live ticker, featured drops |
| `/shop` | Catalog with category, price, and sort filters (`?category=`, `?q=`) |
| `/product/:id` | Product detail — gallery, live stock gauge, live viewers, sizes |
| `/cart` | Cart with quantity steppers and promo code (`VAULT10`) |
| `/checkout` | 3-step checkout: shipping → payment → review |
| `/order-confirmation` | Order summary with a live-advancing status tracker |
| `/wishlist` | Saved products |
| `/login`, `/register` | UI-only auth forms (no real backend) |
| `*` | 404 |

## Real-time simulation

These are implemented with hooks in `src/hooks/`, no WebSocket/server required:

- `useCountdown` — live drop/flash-sale countdowns
- `useLiveStock` — inventory that "sells down" on an interval
- `useLiveViewers` — fluctuating "people viewing" counts
- `useNotificationFeed` — a rolling feed of fake "just sold" toasts

## Notes

- Product photography uses placeholder images (picsum.photos) since this is a demo catalog — swap `src/data/products.ts` image URLs for real product photography before shipping.
- Payment fields on checkout are for show only; no card data is transmitted anywhere.
