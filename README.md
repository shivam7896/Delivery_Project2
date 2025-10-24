# Food Delivery E-Commerce Monorepo

This repository contains a full-stack food delivery web app with a Node/Express TypeScript backend and a React + Vite + Tailwind frontend.

## Structure
- `server/` – Express API (TypeScript), MongoDB (Mongoose), Stripe, Socket.io
- `client/` – React + Vite + TypeScript + Tailwind UI

## Quickstart

### Backend
1. Copy environment file and configure:
```bash
cp server/.env.example server/.env
```
2. Install deps and run:
```bash
cd server
npm install
npm run dev
```

### Frontend
```bash
cd client
npm install
npm run dev
```

## Features
- User auth (JWT) and roles (customer/admin/courier)
- Restaurants, menu items, orders, offers APIs
- Stripe PaymentIntents and webhook endpoint
- Tailwind UI scaffolding and React Router
- Socket.io scaffolding for real-time order tracking

## Environment
See `server/.env.example` for required variables.

## Build
- Backend: `cd server && npm run build`
- Frontend: `cd client && npm run build`
