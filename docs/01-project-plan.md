# Cold Drink Shop POS — Full Project Plan

## 1. Project Summary

A staff-only Point of Sale (POS) system built for two real cold drink shops, owned by different people, with room to grow into a sellable multi-shop product later.

Core idea: cashier takes an order on screen, the order is routed automatically to the right station (drink counter or kitchen), and the owner gets a clear end-of-day report — no more paper slips, no more walking back and forth.

**Original problem (from initial proposal):** Su Su runs a small cold drink shop near a busy market. She writes every order on paper, walks it to the drink counter or kitchen, and at closing time manually sorts through paper bills to figure out if she made money. This system replaces all of that with one screen.

---

## 2. Scope Walls (What We Are NOT Building)

Keep these boundaries firm — this is what stops the project from ballooning out of control.

- No ingredient-level inventory tracking (not tracking raw stock like "200ml of milk used") — only tracking finished product sales
- No customer-facing app, online ordering, or delivery integration — staff-only, always
- No card/online payment gateway in MVP — cash-based, mark orders as "paid" manually
- No complex permission tiers — just three roles: Staff (Cashier), Shop Owner/Admin, Super Admin (you, the developer)
- No billing/subscription system yet — that is a future phase, not part of MVP
- No real-time chat, loyalty programs, or marketing features

---

## 3. Tech Stack

| Layer | Technology | Why |
|---|---|---|
| Frontend | React (Vite) + Tailwind CSS | Fast dev experience, component reuse across POS screen, kitchen display, and dashboard |
| Backend API | Laravel 11 + Sanctum | Token-based auth, clean REST API, mature ecosystem |
| Database | MySQL | Standard choice for Laravel, handles shared-table multi-tenancy well at this scale |
| Real-time updates | Laravel Reverb (WebSockets) or simple polling with React Query | Push new orders to station screens instantly, or fallback to 3-5 second polling if WebSockets feel like too much |
| Offline support (later phase) | IndexedDB via Dexie.js + Service Worker (PWA) | Lets cashiers keep taking orders when internet drops |
| State management | React Query and/or Zustand | Keeps order status in sync across screens without full page reloads |

---

## 4. Multi-Shop Strategy: Shared Database, Shared Tables

Since the two shops have **different owners**, data isolation matters, but full database-per-tenant is overkill at this scale.

**Chosen approach:** One MySQL database, shared tables, every relevant table has a `shop_id` column. Laravel Global Scopes automatically filter every query by the logged-in user's shop, so there is close to zero risk of one shop accidentally seeing another shop's data.

Why this over the alternatives:

- **Shared tables + shop_id (chosen):** Fast to build, cheap to run, safe if Global Scopes are used consistently. Best fit for 2 shops now, and can be split into schema-per-tenant later if the business grows.
- **Separate schemas per shop:** Stronger isolation, but doubles migration/maintenance work for no real benefit at 2 tenants.
- **Database-per-shop:** Strongest isolation, used by enterprise/regulated SaaS — total overkill for this stage.

If this later becomes a real multi-tenant SaaS product sold to other shop owners, the shared-table foundation can be evolved into schema-per-tenant without a full rewrite, since packages like `stancl/tenancy` support both models.

---

## 5. Roles

| Role | Access |
|---|---|
| Staff (Cashier) | Locked to one shop only. Can take orders, view station queue, mark orders ready/completed |
| Shop Owner/Admin | Locked to their own shop. Can manage menu, prices, staff accounts, view end-of-day reports |
| Super Admin (you) | Bypasses all shop scopes. Can view/manage across all shops — this is your developer/business view |

Staff accounts are shop-specific by design — a cashier from Shop A cannot log into Shop B.

---

## 6. Menu Rules

- Each shop has its own separate menu — no shared master catalog
- Prices may differ between shops for the same-named product
- Shop A can sell both drinks and food; Shop B can be drinks-only — this is controlled by a shop-level setting (`allowed_categories`) plus category-level flags

---

## 7. Phased Roadmap

No fixed deadline — this is a personal project, so phases are ordered by value and risk, not by calendar dates.

### Phase 1 — MVP (Online Only)
- Auth system (Sanctum) with shop-scoped login for Staff and Owner/Admin
- Global Scope setup so every query is auto-filtered by `shop_id`
- Menu management (Owner/Admin): CRUD for categories and products, per shop
- POS order screen (Staff): build cart, submit order
- Station display screens: drink station and kitchen station each see only their relevant order items
- Order status flow: pending → preparing → ready → completed
- End-of-day report: total revenue, order count, top-selling items, filterable by date

### Phase 2 — Super Admin Dashboard
- Cross-shop view for you (the developer/business owner)
- Ability to see both shops' performance side by side
- Basic shop management (add new shop, assign owner)

### Phase 3 — Offline Mode
- Switch order/order_item primary keys to UUIDs (avoids ID collisions when offline devices sync back)
- Turn the React app into a PWA (Service Worker + Web Manifest)
- Use Dexie.js (IndexedDB wrapper) to store orders locally when offline
- Build a sync queue: offline actions queue locally, flush to Laravel once connection returns
- Conflict resolution: start simple with "last write wins" based on `updated_at` timestamps
- Start with just the order-taking screen offline — reports and menu sync offline can come later, they are lower priority and more complex

### Phase 4 — Future: Sellable Multi-Tenant SaaS
- Self-serve shop signup flow for new shop owners
- Billing/subscription system
- Evaluate whether schema-per-tenant or database-per-tenant is needed based on real client count and isolation requirements at that time

---

## 8. Definition of Done (Phase 1 / MVP)

- Cashier can create an order with multiple items and submit it in under 10 seconds
- Drink station and kitchen station each see only their own relevant order items, without needing a manual refresh
- Order status updates live: pending → preparing → ready → completed
- End-of-day report shows total revenue, order count, and top 3 items for any selected date
- Admin can add/edit/delete a product for their shop, and it reflects on the cashier screen immediately
- A staff account created for Shop A cannot log into Shop B under any circumstance
- Shop B (drinks-only) never shows food categories anywhere in its UI, even if food products exist in the database for Shop A
