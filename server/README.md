# Food Delivery Backend (Node + Express + TypeScript)

## Setup

1. Copy `.env.example` to `.env` and fill values.
2. Install deps and run dev:

```bash
cd server
npm install
npm run dev
```

## Scripts
- `npm run dev` – start dev server with ts-node-dev
- `npm run build` – type-check and compile to `dist/`
- `npm start` – run compiled server

## API
- `GET /api/health` – health check
- `POST /api/auth/signup` – signup
- `POST /api/auth/login` – login
- `GET /api/restaurants` – list restaurants
- `POST /api/restaurants` – create (admin)
- `GET /api/menu-items?restaurantId=...` – list items
- `POST /api/menu-items` – create (admin)
- `GET /api/orders/me` – my orders
- `POST /api/orders` – create order (customer)
- `GET /api/offers` – list offers
- `POST /api/offers` – create (admin)
- `POST /api/payments/intent` – create Stripe PaymentIntent (auth required)
- `POST /api/payments/webhook` – Stripe webhook (raw body)
