# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

A **two-sided marketplace platform** (v1.0) for selling AI agents, automation workflows, and digital products. Sellers list and manage products; buyers discover, purchase, and review them. Web-only (no native mobile). Feature roadmap lives in `FEATURES.md`; full spec in `marketplace-prd.md`.

## Tech Stack

- **Backend**: Laravel 12 (PHP 8.2+), Inertia.js v2, Laravel Sanctum
- **Frontend**: React 18, Tailwind CSS, HeadlessUI, Ziggy (named routes in JS)
- **Auth**: Laravel Breeze (Inertia/React variant), MustVerifyEmail enforced
- **Database**: MySQL 8.0 (SQLite in-memory for tests)
- **Payments**: Stripe (scaffolded, not yet integrated)
- **Build**: Vite 7
- **Hosting target**: Hostinger Business Web Hosting (LiteSpeed + MySQL)

## Commands

### Development

```bash
composer run dev       # Starts all four processes concurrently: Laravel server, queue worker, Pail log viewer, Vite HMR
composer run setup     # First-time setup: install deps, generate key, migrate, build assets
composer run test      # Clear config cache + run PHPUnit
```

Individual servers if needed:
```bash
php artisan serve      # Laravel dev server only (http://localhost:8000)
npm run dev            # Vite HMR only
```

### Testing

```bash
php artisan test                          # Run all tests
php artisan test --filter=ClassName       # Run a specific test class
php artisan test tests/Feature/Auth       # Run tests in a directory
```

Tests use SQLite `:memory:` (configured in `phpunit.xml`), bcrypt rounds = 4, array-based session/mail/cache.

### Linting & Formatting

```bash
./vendor/bin/pint      # Laravel Pint (PHP code style fixer)
```

### Database

```bash
php artisan migrate                    # Run pending migrations
php artisan migrate:fresh --seed       # Reset DB and seed demo data
```

### Seeder Demo Accounts

After seeding, these accounts are available (password: `Password1!`):
- `buyer@example.com` (buyer role, with default address)
- `seller@example.com` (seller role, "AI Solutions Co")
- `seller2@example.com` (seller role, "AutomateHub")

## Architecture

### Request Flow

```
Browser → Laravel Route → Controller → Inertia::render('Page/Name', [...props])
                                          ↓
                                    React component at resources/js/Pages/Page/Name.jsx
```

All pages receive shared props via `HandleInertiaRequests` middleware: `auth.user` (with role), `flash.success/error`, `cart_count`, `unread_notifications`.

### Role-Based Routing (routes/web.php)

Three route groups enforce access control via custom middleware aliases (`buyer`, `seller`) registered in `bootstrap/app.php`:

| Prefix | Middleware | Controllers |
|--------|-----------|-------------|
| `/buyer/*` | `auth`, `verified`, `buyer` | Cart, Checkout, Orders, Reviews, Addresses |
| `/seller/*` | `auth`, `verified`, `seller` | Dashboard, Listings (resource), Orders, Profile, Reviews, Analytics |
| (none) | `auth` | Profile, Notifications |

Public routes: `/` (home), `/browse`, `/listings/{listing}`, `/sellers/{sellerProfile}`, static pages.

The `/dashboard` route redirects sellers to `seller.dashboard` and renders `Buyer/Dashboard` for buyers.

### User Roles

Two roles stored as `role` column on `users` table: `buyer` and `seller`. Checked via `$user->isBuyer()` / `$user->isSeller()`. Sellers cannot purchase; buyers cannot create listings.

### Models & Key Relationships

14 models in `app/Models/`:

- **User** → hasOne `SellerProfile`, hasMany `Listing` (as seller), `Order` (as buyer), `Address`, `Review`, `Cart`, `NotificationPreference`
- **Listing** → belongsTo `User` (seller), `Category`; morphMany `Media`; hasMany `Review`, `OrderItem`. Uses **SoftDeletes**. Route key is **slug** (`getRouteKeyName()`). Scopes: `active()`, `search()`.
- **Order** → belongsTo `User` (buyer); hasMany `OrderItem`, `OrderMessage`. Stores `shipping_address` as JSON snapshot.
- **OrderItem** → belongs to `Order`, `Listing`, seller `User`. Tracks per-seller fulfillment status.
- **Review** → belongsTo `Listing`, buyer `User`, `OrderItem`. Has morphMany `Media` and hasMany `ReviewReport`.
- **Category** → self-referencing `parent_id` for hierarchical categories; hasMany `Listing`.
- **Media** → polymorphic (`mediable`) for both Listing and Review images.
- **Cart / CartItem** → per-user cart. Use `$user->getOrCreateCart()` for lazy creation.
- **SellerProfile** → one-to-one with User; stores business info, ratings, revenue. Route-model-bound by `slug` in seller routes.

### Authorization

- **ListingPolicy** registered in `AppServiceProvider` via `Gate::policy()` — controls listing CRUD.
- **EnsureBuyer** / **EnsureSeller** middleware (aliased as `buyer` / `seller`) — gate route groups.
- **Password defaults** set in `AppServiceProvider`: min 8, mixed case, numbers, symbols.

### Frontend Structure

Pages follow controller namespacing: `resources/js/Pages/{Auth,Browse,Buyer,Seller,Notifications,Profile}/`.

Layouts: `AuthenticatedLayout` (nav with cart count + notifications) and `GuestLayout`. Forms use Inertia's `useForm` hook.

### Database Schema

All marketplace tables live in a single migration: `2026_02_20_000001_create_marketplace_tables.php`. Key design choices:
- Listing statuses: `draft`, `active`, `paused`, `archived`, `sold_out`
- Order item statuses: `pending`, `confirmed`, `shipped`, `delivered`, `cancelled`, `refunded`
- Review statuses: `pending`, `published`, `rejected`
- Polymorphic `media` table shared by listings and reviews
- JSON columns: `tags` (listings), `shipping_address` (orders), `data` (notifications)

## Key PRD Constraints

Refer to `marketplace-prd.md` for full spec. Critical rules:

- **Auth**: Email/password + Google OAuth + Apple Sign-In (OAuth scaffolded, not yet implemented). Bcrypt cost factor 12. Email verification required. Rate limiting: 5 failed logins per 15min; account lock after 10 consecutive failures. Optional 2FA/TOTP.
- **Reviews**: Post-purchase only (must have completed order for that listing).
- **Compliance**: WCAG 2.1 AA, GDPR/CCPA, OWASP Top 10, PCI-DSS (no direct card storage).
- **Performance**: <2s page load P90, support 10k concurrent users.
- **Out of scope for v1.0**: In-platform messaging outside order threads, auctions, subscriptions, seller promo tools, native mobile, multi-currency.
