# DarNile — Sudanese Hard-Currency Fintech Platform

A full-stack monorepo for DarNile, a USD digital wallet and virtual card platform built for the Sudanese diaspora.

## Architecture

```
darnile/
├── apps/
│   ├── web/        Next.js 14 App Router + TypeScript + Tailwind
│   └── mobile/     Expo 52 + React Native + TypeScript
└── packages/
    └── shared/     Design tokens + TypeScript interfaces
```

## Prerequisites

- Node.js 18+
- MongoDB 6+ (local or Atlas)
- npm 9+

## Setup

```bash
# 1. Clone and install
git clone <repo>
cd darnile
npm install

# 2. Configure environment
cp apps/web/.env.local.example apps/web/.env.local
# Edit .env.local and set:
#   MONGODB_URI=mongodb://localhost:27017/darnile
#   JWT_SECRET=<at least 32 random chars>

# 3. Start MongoDB (if local)
mongod

# 4. Run the web app
npm run dev:web

# 5. Visit http://localhost:3000
```

## Web App

- Landing page at `/` (redirects to dashboard if authenticated)
- Register at `/register` — creates user + virtual card + seed transactions
- Login at `/login`
- KYC flow at `/kyc` → `/kyc/selfie`
- Dashboard at `/dashboard`
- Card management at `/card`
- Send money at `/send`
- Top-up wallet at `/topup`
- Transaction history at `/activity`
- Card controls at `/settings`

## Mobile App

```bash
npm run dev:mobile
# Then scan QR with Expo Go app
```

## Design System

Colors, fonts, and component tokens live in `packages/shared/src/theme.ts`.

- Navy (`#0B1B2E`) — primary dark background
- Gold (`#C9A24A`) — brand accent
- Cream (`#F5EEDC`) — light variant
- Fonts: Instrument Serif (display), Geist (body), Geist Mono (data)

## API Endpoints

| Method | Path | Description |
|--------|------|-------------|
| POST | `/api/auth/register` | Register + create card + seed transactions |
| POST | `/api/auth/login` | Login, set session cookie |
| POST | `/api/auth/logout` | Clear session |
| GET | `/api/auth/me` | Get current user |
| GET | `/api/wallet` | Get balance + SDG rate |
| POST | `/api/wallet/topup` | Add funds |
| GET/PATCH | `/api/card` | Get or update virtual card |
| GET | `/api/transactions` | List transactions |
| POST | `/api/transfer` | Send money to another user |

## Demo Account

After registering, your account is seeded with:
- Balance: $1,284.50
- 3 seed transactions (Steam purchase, Bank of Khartoum top-up, P2P transfer)
- A virtual Visa card

---

*Design prototype files are in `project/`. Chat history in `chats/`.*
