# Roshni Creations

Roshni Creations is a full-stack e-commerce storefront for handcrafted jewellery, built with Next.js 15, Supabase, and Tailwind CSS. It features an editorial, motion-led design with a complete shopping experience from browsing to checkout.

## Features

- **Product Catalog** — filterable and sortable product grid with category filters, hover image swap, and featured badges
- **Product Detail** — multi-image grid, quantity selector synced with cart, add to cart, and wishlist toggle
- **Shopping Cart** — persistent slide-out cart sheet with quantity controls and live total calculation
- **Wishlist** — add/remove products from wishlist with optimistic UI, synced to Supabase per user
- **Authentication** — email/password sign up and sign in via Supabase Auth, with Google OAuth support
- **User Profile** — tabbed profile page with order history, wishlist overview, account stats (total spent, order count, wallet balance), and editable personal info
- **Checkout** — delivery details form with Razorpay payment integration and order confirmation page
- **Order Tracking** — order history with status badges (pending, processing, shipped, delivered, cancelled) and payment status
- **Responsive Design** — fully responsive across mobile, tablet, and desktop
- **Cinzel Decorative typography** — elegant display font applied across all page headings

## Tech Stack

- Next.js 15 (App Router)
- Supabase (Auth + Postgres)
- Drizzle ORM
- Zustand (client state)
- Tailwind CSS v4
- Framer Motion
- Razorpay

## Getting Started

```bash
pnpm install
pnpm dev
```

Copy `.env.example` to `.env` and fill in your Supabase and Razorpay credentials.
