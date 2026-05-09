# PB Store

A modern, single-page e-commerce web application for a youth streetwear and lifestyle brand, featuring a dark aesthetic, animated UI, and a multi-step checkout flow.

---

## Project Structure

```
PB store/
├── app.js          # Front-end application logic (products, cart, wishlist, checkout)
├── index.html      # Main storefront (single-page app shell)
├── Login.html      # Standalone sign-in / sign-up page
├── .vscode/
│   └── settings.json
└── node_modules/   # Dependencies
```

---

## Features

- **Animated loader** with progress bar on page load
- **Custom cursor** with follower animation
- **Scroll-aware navbar** that changes style on scroll
- **Single-page navigation** — all pages (Home, Shop, Cart, Wishlist, Checkout) render within one HTML document
- **Product catalogue** with grid/list view toggle
- **Filtering** by category, new arrivals, and sale items
- **Wishlist** with badge counter, persisted via localStorage (`pb_wish`)
- **Shopping cart** persisted via localStorage (`pb_cart`)
- **Multi-step checkout** with form validation
- **Newsletter subscription** UI
- **Toast notifications** for user feedback
- **Dark-mode-first design** with a near-black (`#0a0a0a`) colour scheme

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | Vanilla HTML, CSS, JavaScript (SPA pattern) |
| Fonts | Bebas Neue, DM Mono, Outfit (Google Fonts) |
| Backend (planned/partial) | Node.js, Express |
| Database | MySQL (via `mysql2`) |
| Auth | JWT (`jsonwebtoken`), bcrypt |
| Config | dotenv |
| Other deps | cors, body-parser |

---

## Getting Started

### Prerequisites

- Node.js (v16+)
- MySQL server

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

Create a `.env` file in the project root:

```env
JWT_SECRET=your_secret_key_here
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_db_password
DB_NAME=pb_store
PORT=3000
```

### 3. Set up the database

```sql
CREATE DATABASE pb_store;
```

Run any migration scripts to create required tables.

### 4. Start the server

```bash
node server.js   # or whichever entry point starts the Express server
```

Open `http://localhost:3000` in your browser.

---

## Product Categories

| Category | Description |
|----------|-------------|
| Boys Collection | Apparel including jackets, hoodies, and more |
| Footwear | Shoes and sneakers |
| Accessories | Add-ons and extras |
| New Arrivals | Items flagged `isNew: true` |
| Sale | Items flagged `isSale: true` |

Products include fields for `rating`, `reviews`, `sizes`, `colors`, `stock`, and an optional `badge` label (e.g. `NEW`, `SALE`).

---

## Pages

| Page | Route / Trigger |
|------|----------------|
| Home | Default / `showPage('home')` |
| Shop | `showShop(category)` |
| Product Detail | `showProduct(id)` |
| Cart | `showPage('cart')` |
| Wishlist | `showPage('wishlist')` |
| Checkout | `showPage('checkout')` |
| Login | Separate file — `Login.html` |

---

## Notes

- Cart and wishlist are stored in `localStorage` — no backend cart endpoint is required for the current front-end build.
- The checkout form validates required fields (`firstName`, `lastName`, `email`, `phone`, `address`, `city`, `postcode`) before proceeding.
- `Login.html` is a fully standalone page with its own embedded styles; it is not part of the SPA shell.
- The project does not include a `.env` file — make sure to create one before running the server.
