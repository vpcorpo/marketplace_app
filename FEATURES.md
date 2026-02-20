# Feature Breakdown — Marketplace v1.0

Phased implementation plan derived from `marketplace-prd.md`. Features are ordered by dependency — each phase builds on the previous one.

---

## Phase 1: Foundation (Auth & Core Models)

### 1. Database Schema & Migrations
- [ ] Extend `users` table: add `role` enum (buyer/seller), `phone`, `avatar_url`, `email_verified_at` (already exists), `is_locked`, `failed_login_attempts`
- [ ] Create `addresses` table (polymorphic: user billing/shipping)
- [ ] Create `seller_profiles` table (business_name, slug, description, logo, banner, policies, rating_avg, rating_count)
- [ ] Add indexes for common queries (role, email, slug)

### 2. Authentication Enhancements
- [ ] Add role selection (buyer/seller) to registration form
- [ ] Enforce email verification before account activation (Breeze provides this — ensure `MustVerifyEmail` is enabled)
- [ ] Password reset flow (Breeze provides this — verify 1-hour expiry in config)
- [ ] Set bcrypt rounds to 12 in `.env` (already configured: `BCRYPT_ROUNDS=12`)

### 3. Role-Based Middleware
- [ ] Create `EnsureBuyer` middleware — restricts routes to buyer role
- [ ] Create `EnsureSeller` middleware — restricts routes to seller role
- [ ] Register middleware aliases in `bootstrap/app.php`
- [ ] Add role-based redirect after login (buyers → browse, sellers → dashboard)

### 4. Profile Management
- [ ] Buyer profile edit (name, email, phone, avatar, addresses)
- [ ] Seller profile setup/edit (business name, description, logo, banner, return/shipping policies)
- [ ] Public seller storefront page (`/sellers/{slug}`)

---

## Phase 2: Seller Core

### 5. Category Taxonomy
- [ ] Create `categories` table (name, slug, parent_id for nesting, icon, sort_order)
- [ ] Seed initial categories
- [ ] Category management (admin only, or hardcoded for v1)

### 6. Listing CRUD
- [ ] Create `listings` table (seller_id, category_id, title, slug, description, price, compare_at_price, status enum: draft/active/paused/archived/sold_out, sku, condition)
- [ ] Listing create form (title, description, price, category, images, inventory)
- [ ] Listing edit form
- [ ] Listing status transitions: publish, pause, archive, reactivate
- [ ] Duplicate listing action
- [ ] Soft-delete listing

### 7. Media Uploads
- [ ] Create `media` table (polymorphic: mediable_type/mediable_id, file_path, file_name, mime_type, size, sort_order)
- [ ] Image upload endpoint with validation (max 10 per listing, max 5MB each, JPEG/PNG/WebP)
- [ ] Image reordering (drag-and-drop on frontend)
- [ ] Thumbnail generation
- [ ] Storage: local disk for dev, S3-compatible for production

### 8. Inventory Management
- [ ] Add `quantity` and `low_stock_threshold` columns to `listings`
- [ ] Auto-decrement stock on order placement
- [ ] Auto-set status to `sold_out` when quantity reaches 0
- [ ] Low-stock alert (in-app notification when quantity ≤ threshold)
- [ ] Seller can manually adjust stock

### 9. Seller Dashboard
- [ ] Dashboard overview page: listing counts by status, recent orders, revenue summary
- [ ] Listings index with status filter tabs (active, draft, paused, archived, sold out)
- [ ] Quick-action buttons (edit, pause, archive, duplicate)

---

## Phase 3: Buyer Core

### 10. Browse & Search
- [ ] Public listings index page with pagination
- [ ] Category-based filtering (sidebar or dropdown)
- [ ] Text search (title, description) using MySQL FULLTEXT or LIKE
- [ ] Sort by: newest, price low-to-high, price high-to-low, best rated
- [ ] Price range filter
- [ ] Condition filter

### 11. Item Detail Page
- [ ] Full listing view: images (gallery/carousel), title, price, description, seller info card
- [ ] Breadcrumb navigation (category → subcategory → listing)
- [ ] Stock availability indicator
- [ ] "Add to Cart" button
- [ ] Reviews section (loaded below)
- [ ] Related listings (same category)

### 12. Cart & Checkout
- [ ] Create `carts` and `cart_items` tables (or use session-based cart)
- [ ] Add to cart (with quantity selection)
- [ ] Cart page: item list, quantity adjustment, remove, subtotal
- [ ] Cart validation: check stock availability before checkout
- [ ] Checkout page: shipping address, order summary, payment
- [ ] Guest checkout not supported (must be logged in as buyer)

### 13. Stripe Integration
- [ ] Install `laravel/cashier` or use Stripe SDK directly
- [ ] Payment intent creation on checkout
- [ ] Stripe Elements embedded in checkout form (PCI-DSS compliant — no card data touches server)
- [ ] Payment confirmation and webhook handling
- [ ] Store payment reference (stripe_payment_intent_id) on order
- [ ] Handle failed payments gracefully

### 14. Order Creation
- [ ] Create `orders` table (buyer_id, status enum: pending/confirmed/shipped/delivered/cancelled/refunded, total, shipping_address snapshot, payment_intent_id)
- [ ] Create `order_items` table (order_id, listing_id, seller_id, quantity, unit_price, subtotal)
- [ ] Order placed → decrement stock → send confirmation email
- [ ] Order status enum and transitions
- [ ] Multi-seller order splitting (one order can have items from multiple sellers, grouped by seller for fulfillment)

---

## Phase 4: Order Management

### 15. Seller Order Management
- [ ] Seller orders index: filterable by status
- [ ] Order detail view (items, buyer shipping address, payment status)
- [ ] Confirm order action
- [ ] Ship order action (enter tracking number + carrier)
- [ ] Cancel order action (with reason; triggers refund flow)

### 16. Buyer Purchase History
- [ ] Orders list page with status filter and date sorting
- [ ] Order status badge (pending, confirmed, shipped, delivered, cancelled)
- [ ] Reorder action (add same items to cart)

### 17. Order Detail View
- [ ] Itemized breakdown with listing thumbnails
- [ ] Shipping info and tracking link
- [ ] Order communication thread (buyer ↔ seller per order)
- [ ] Create `order_messages` table (order_id, sender_id, body, created_at)

### 18. Receipt Generation
- [ ] PDF receipt generation (using `barryvdh/laravel-dompdf` or similar)
- [ ] Download receipt button on order detail page
- [ ] Include: order number, date, items, prices, taxes, total, seller info, buyer info

---

## Phase 5: Reviews & Trust

### 19. Review Submission
- [ ] Create `reviews` table (listing_id, buyer_id, order_id, rating 1-5, title, body, status: pending/published/rejected)
- [ ] Review form on order detail page (post-delivery only)
- [ ] 90-day window after delivery to leave a review
- [ ] One review per buyer per listing per order
- [ ] Optional image upload with review

### 20. Review Display
- [ ] Aggregated rating display on listing card and detail page
- [ ] Rating distribution histogram (5-star breakdown)
- [ ] Individual review cards (rating, text, date, buyer name, seller response)
- [ ] Sort reviews by: newest, highest, lowest, most helpful
- [ ] Pagination for reviews

### 21. Seller Review Responses
- [ ] One public response per review
- [ ] Response form on seller's order/review management page
- [ ] Response displayed below the review on listing page

### 22. Review Moderation
- [ ] Automated screening: flag reviews with profanity or suspicious patterns
- [ ] Report review mechanism (any user can flag)
- [ ] Create `review_reports` table (review_id, reporter_id, reason, status)
- [ ] Admin review queue (future: for now, auto-publish with flag system)

---

## Phase 6: Notifications & Analytics

### 23. Notification System
- [ ] Use Laravel's built-in notification system (database + mail channels)
- [ ] Create `notifications` table (via `php artisan notifications:table`)
- [ ] Notification types:
  - Order placed (seller)
  - Order confirmed/shipped/delivered (buyer)
  - New review received (seller)
  - Review reminder (buyer, 7 days post-delivery)
  - Low stock alert (seller)
  - Account security events (all users)
- [ ] In-app notification bell with unread count
- [ ] Notification dropdown/page with mark-as-read

### 24. Notification Preferences
- [ ] Create `notification_preferences` table (user_id, notification_type, email_enabled, in_app_enabled)
- [ ] Preferences settings page
- [ ] Per-category opt-out (e.g., disable marketing emails but keep order updates)

### 25. Seller Analytics Dashboard
- [ ] Revenue over time (daily/weekly/monthly chart)
- [ ] Total orders and order status breakdown
- [ ] Top-performing listings (by revenue, by quantity sold)
- [ ] Average rating and review count
- [ ] Views/conversion metrics (if tracking is implemented)

---

## Phase 7: Security Hardening & Polish

### 26. Two-Factor Authentication (TOTP)
- [ ] Install `pragmarx/google2fa-laravel` or similar
- [ ] 2FA setup page: QR code generation, backup codes
- [ ] 2FA challenge on login
- [ ] Optional for all users; mandatory for sellers exceeding revenue threshold
- [ ] Recovery flow via backup codes

### 27. Session Management
- [ ] Active sessions page: list all sessions with device info, IP, last activity
- [ ] Revoke individual sessions
- [ ] "Log out all other sessions" action
- [ ] Track session metadata (user_agent, ip_address, last_active_at)

### 28. Rate Limiting
- [ ] Login throttling: 5 attempts per 15 minutes per IP (Laravel's built-in throttle)
- [ ] Account lock after 10 consecutive failures (unlock via email or time-based)
- [ ] API rate limiting for any future API endpoints
- [ ] CAPTCHA integration for suspicious activity (optional)

### 29. OAuth Social Login
- [ ] Install `laravel/socialite`
- [ ] Google OAuth 2.0 provider
- [ ] Apple Sign-In provider
- [ ] Link/unlink social accounts from profile settings
- [ ] Handle existing email conflicts on social login

### 30. Account Deletion (GDPR/CCPA)
- [ ] Account deletion request flow (confirm with password)
- [ ] Data anonymization: replace PII with placeholder values
- [ ] Retain order records (anonymized) for financial compliance
- [ ] Delete uploaded media
- [ ] Cancel active listings on seller account deletion
- [ ] Send confirmation email after deletion

### 31. Accessibility Audit (WCAG 2.1 AA)
- [ ] Semantic HTML throughout
- [ ] ARIA labels on interactive elements
- [ ] Keyboard navigation for all flows
- [ ] Color contrast compliance (4.5:1 minimum for text)
- [ ] Focus indicators on all focusable elements
- [ ] Screen reader testing (VoiceOver / NVDA)
- [ ] Form error announcements via `aria-live`

### 32. Performance Optimization
- [ ] Database query optimization: eager loading, avoid N+1
- [ ] Add database indexes for frequent queries
- [ ] Implement caching strategy (config, route, view caching for production)
- [ ] Lazy load images on listing pages
- [ ] Pagination everywhere (no unbounded queries)
- [ ] CDN for static assets (production)
- [ ] OPcache + LiteSpeed tuning for Hostinger

---

## Implementation Notes

- **Start with Phase 1**, as all other phases depend on auth and role infrastructure.
- **Phases 2 and 3** can be partially parallelized (seller listing CRUD doesn't block buyer browse UI scaffolding).
- **Phase 4** requires both seller listings and buyer checkout to be functional.
- **Phase 5** requires completed order flow (delivery status must exist).
- **Phases 6 and 7** are largely independent of each other and can be worked on in parallel.
- For testing, the project uses SQLite (`:memory:`) via `phpunit.xml` config to avoid requiring MySQL in CI.
