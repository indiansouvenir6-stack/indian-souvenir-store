# Indian Souvenir Store (React + Node + Stripe) — ZIP-ready starter

A modern, end-to-end e-commerce starter for **Indian souvenirs**:
- ✅ React (Vite + TypeScript) + Tailwind UI
- ✅ Auth (email/password) with JWT (access + refresh)
- ✅ Product catalog (SQLite via Prisma)
- ✅ Cart + Checkout (Stripe Checkout)
- ✅ Orders + Payment status updated via Stripe webhook

> **Important:** Stripe payments require a server component. The **Stripe Secret Key** stays in `server/.env`.

---

## 1) Prerequisites
- Node.js 18+ (Node 20 recommended)
- A Stripe account (test mode is fine)

---

## 2) Setup (local)
### Install deps
```bash
npm install
```

### Server env
Copy and edit:
```bash
cp server/.env.example server/.env
```

### Web env
Copy and edit:
```bash
cp web/.env.example web/.env
```

### Database
```bash
npm run db:setup -w server
```

### Run
In one terminal:
```bash
npm run dev
```

- Web: http://localhost:5173
- API: http://localhost:8080

---

## 3) Stripe setup (test mode)
Set in `server/.env`:
- `STRIPE_SECRET_KEY`
- `STRIPE_WEBHOOK_SECRET` (optional until you use the webhook)

### Webhook (recommended)
Install Stripe CLI and run:
```bash
stripe listen --forward-to localhost:8080/api/webhooks/stripe
```
Then copy the printed webhook signing secret into `STRIPE_WEBHOOK_SECRET`.

---

## 4) Default users
When you run `db:setup`, it seeds sample products. You can register a new user from UI.

---

## 5) Project structure
- `web/` — React app (catalog, cart, auth, checkout)
- `server/` — Express API + Prisma + Stripe

---

## Notes
- This repo uses SQLite for simple local dev. Swap to Postgres for production.
- For production auth hardening: add email verification, password reset, 2FA, and rotate refresh tokens.
