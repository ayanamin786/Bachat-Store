# Bachat. - Premium E-commerce Storefront

A Bachat, editorial-style fashion and lifestyle store built with **Next.js 15 (App Router)**, **JavaScript**, **Tailwind CSS**, **Axios**, **React Context** and **Stripe Checkout**. Product data comes from the [FakeStore API](https://fakestoreapi.com/products). There is no database and no login: customers shop as guests, and the cart and wishlist live in `localStorage`.

## Requirements

- Node.js 18.18 or newer (20+ recommended)
- A free [Stripe account](https://dashboard.stripe.com/register) (test mode is fine)

## Install and run

```bash
cd Bachat-commerce
npm install
cp .env.example .env.local      # Windows: copy .env.example .env.local
# edit .env.local and add your Stripe keys (see below)
npm run dev
```

Open http://localhost:3000.

Production build:

```bash
npm run build
npm start
```

## Environment variables

| Variable | Where to get it |
| --- | --- |
| `STRIPE_SECRET_KEY` | Stripe Dashboard > Developers > API keys > **Secret key** (`sk_test_...`) |
| `STRIPE_WEBHOOK_SECRET` | `whsec_...` from the Stripe CLI (local) or your webhook endpoint (production) |
| `NEXT_PUBLIC_SITE_URL` | `http://localhost:3000` locally, your real domain in production |

Secret keys are only read in server code (`src/app/api/*`, `src/lib/stripe.js`). They are never sent to the browser.

## Stripe setup (needs your own keys)

The site runs without keys, but **checkout will return a "Payments are not configured" error until you add them.**

1. **Secret key** - copy your test secret key into `STRIPE_SECRET_KEY` in `.env.local`, then restart `npm run dev`.
2. **Webhook (local)** - install the [Stripe CLI](https://docs.stripe.com/stripe-cli), then in a second terminal:
   ```bash
   stripe login
   stripe listen --forward-to localhost:3000/api/webhook
   ```
   The CLI prints a signing secret starting with `whsec_`. Put it in `STRIPE_WEBHOOK_SECRET` and restart the dev server.
3. **Test a payment** - add items, go to checkout, and pay with card `4242 4242 4242 4242`, any future expiry, any CVC. The terminal running `npm run dev` will log `[order confirmed]` when the webhook arrives.
4. **Webhook (production)** - in the Stripe Dashboard go to Developers > Webhooks > Add endpoint, use `https://YOUR-DOMAIN/api/webhook`, and subscribe to:
   - `checkout.session.completed`
   - `checkout.session.async_payment_succeeded`
   - `checkout.session.async_payment_failed`

   Copy that endpoint's signing secret into your host's `STRIPE_WEBHOOK_SECRET`. Also set `NEXT_PUBLIC_SITE_URL` and use live keys (`sk_live_...`) when you go live.

## How payment works

1. The cart page and checkout page show prices for convenience only.
2. On "Pay securely" the browser POSTs **only product IDs, quantities and customer details** to `/api/checkout`.
3. The server validates the input, **re-fetches prices from FakeStore**, rejects unknown IDs / bad quantities, and computes the real subtotal, shipping and total in cents.
4. It creates a **dynamic Stripe Checkout Session** (no static Payment Link) and returns the Stripe-hosted URL.
5. The browser redirects to Stripe, which shows the correct total.
6. After payment Stripe redirects to `/success?session_id=...`. That page asks `/api/session` what Stripe reports and only clears the cart when the session is `paid`. It is a display convenience, not proof of payment.
7. **The webhook (`/api/webhook`) is the source of truth.** It verifies Stripe's signature against the raw request body and calls `fulfillOrder()` in `src/lib/fulfillment.js` only for paid sessions.

Shipping: flat $9.99, free for subtotals of $100 or more (`src/lib/shipping.js`, used by both the checkout display and the server charge).

## Things to know

- **No database.** `fulfillOrder()` logs the confirmed order to the server console. To email receipts or store orders, add that code there and make it idempotent (Stripe may deliver an event more than once; key on `session.id`).
- **Newsletter form** validates the email and saves it in the browser only. It is not connected to an email provider.
- **Customer details** (name, phone, address) are attached to the Stripe session as metadata and are visible in the Dashboard and webhook payload. Stripe's collected card billing details are separate.
- **FakeStore API** is a free demo service and occasionally slow or unavailable. The UI shows error states with a retry button, and checkout returns a clear error if prices can't be verified.
- Fonts (Anton, Inter) load from Google Fonts at runtime with system fallbacks.

## Folder structure

```
Bachat-commerce/
├── .env.example
├── jsconfig.json                 # "@/..." import alias
├── next.config.mjs
├── package.json
├── postcss.config.js
├── tailwind.config.js            # brand colours, fonts, animations
└── src/
    ├── app/
    │   ├── layout.js             # shell: announcement bar, navbar, footer, cart drawer
    │   ├── template.js           # page-transition fade
    │   ├── globals.css
    │   ├── page.js               # /
    │   ├── error.js  not-found.js    # loading UIs live in pages (spinners, skeletons, Suspense)
    │   ├── shop/page.js          # /shop
    │   ├── category/[name]/page.js
    │   ├── product/[id]/page.js
    │   ├── cart/page.js
    │   ├── wishlist/page.js
    │   ├── checkout/page.js
    │   ├── success/page.js
    │   ├── cancel/page.js
    │   └── api/
    │       ├── checkout/route.js # creates the Stripe Checkout Session
    │       ├── webhook/route.js  # verifies + handles Stripe events
    │       └── session/route.js  # read-only session status for /success
    ├── components/               # Navbar, Footer, AnnouncementBar, Hero, ProductCard,
    │                             # ProductGrid, CategorySection, FeaturedProducts, CartItem,
    │                             # WishlistItem, CheckoutSummary, LoadingSpinner,
    │                             # ProductSkeleton, EmptyState + CartDrawer, ShopBrowser, ...
    ├── context/                  # CartContext, WishlistContext, Providers
    ├── hooks/useProducts.js      # cached Axios fetch of the catalogue
    └── lib/                      # api, stripe, validation, shipping, format, categories, ...
```
