# Bechedaw.com — Client (Next.js)

**Bechedaw.com** is a role-based community buy-and-sell marketplace for pre-owned goods with verified sellers, moderated listings, Stripe payments, and an AI shopping assistant.

## Live URL

- Production URL: `https://bechedaw-web-eight.vercel.app/`

## Key Features

- **Role-Based Access Control (RBAC)**: Buyer (`user`), Seller (`seller` with `pending`/`approved`/`rejected` status), and Admin (`admin`).
- **Authentication**: Better Auth with Email/Password, Google OAuth, and JWT verification.
- **Marketplace Search**: Backend-powered search, category/condition/location/price filtering, sorting, and pagination.
- **Stripe Checkout**: Server-verified payments with transactional order confirmation.
- **Dashboards & Analytics**: Separate responsive dashboards for Buyers, Sellers, and Admins powered by MongoDB aggregation pipelines.
- **Bechedaw AI Assistant**: Gemini-powered shopping helper recommending real approved listings.

## Test Credentials

- **Admin**: `admin@gmail.com` / `Admin1234`
- **Seller**: `seller@gmail.com` / `Seller1234`
- **User (Buyer)**: `buyer@mailinator.com` / `Pa$$w0rd!`

## NPM Packages Used

- `next`, `react`, `react-dom`
- `better-auth`
- `lucide-react`, `framer-motion`
- `react-markdown`, `remark-gfm`
- `clsx`, `tailwind-merge`, `class-variance-authority`
