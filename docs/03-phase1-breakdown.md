# Phase 1 (MVP) — Piece by Piece Breakdown

## What "MVP" Means Here

MVP = Minimum Viable Product. It's the smallest version of the app that is still genuinely usable end-to-end by Su Su's real shop — not a prototype, not a demo, an actual working tool she could use tomorrow morning to take orders and see her daily sales. Nothing fancy, nothing optional, just the core loop: order in -> order routed -> order fulfilled -> money tracked. Offline mode, super admin dashboard, and SaaS features are all deliberately excluded from MVP — they come later in Phase 2/3/4.

---

## About Roles: Order Taker, Drink Maker, Kitchen Person

Good catch to double check this. In the current plan, "order taker," "drink maker," and "kitchen person" are NOT three separate system roles — they are all just the **Staff (Cashier)** role in terms of login/permissions. Here's why:

- All three job functions log in with the same type of account (Staff), because they all need to do the same basic things: view the order queue for their station, and mark items ready.
- What differs is not their *permission level*, but which **screen/view** they use:
  - Person taking orders uses the **POS Order Screen** (build cart, submit order)
  - Person making drinks uses the **Drink Station Screen** (sees only drink items, marks them ready)
  - Person in the kitchen uses the **Kitchen Station Screen** (sees only food items, marks them ready)
- Any staff account can technically access any of these screens (small shop, staff often multitask), but the screens themselves filter data by `station_type`, not by a special role field.

If in real practice you want to lock a specific staff account to only ever see the Drink Station screen (never the order-taking screen), that's a small addition — a `station_assignment` field on `users` (e.g. "order_taker", "drink_station", "kitchen_station"). This is optional for MVP but easy to add if Su Su's shop wants it. Worth deciding once you see how the real shop staff actually work day to day.

**Recommendation:** Keep it simple for MVP — one Staff role, three screens, everyone can access all of them. Add strict per-person screen-locking later only if it turns out to be a real problem in practice.

---

## Phase 1 Broken Into Pieces

Each piece below is meant to be buildable and testable on its own before moving to the next.

### Piece 1: Project Setup
- Set up Laravel backend project (API only, Sanctum installed)
- Set up React + Vite + Tailwind frontend project
- Connect the two locally (CORS config, basic API test call)
- Set up MySQL database and run first empty migration
- **Done when:** React app can successfully hit a Laravel test endpoint and show a response on screen

### Piece 2: Shops & Auth Foundation
- Build `shops` and `users` tables/migrations
- Build login/logout with Sanctum (token-based)
- Build the Global Scope that auto-filters queries by `shop_id`
- Seed 2 test shops with 1 owner + 1 staff account each
- **Done when:** Logging in as Shop A staff and calling any API endpoint never returns Shop B's data, even by accident

### Piece 3: Menu Management (Owner/Admin)
- Build `categories` and `products` tables/migrations
- Build CRUD API endpoints for categories/products (owner-only)
- Build simple admin UI: add/edit/delete category, add/edit/delete product (name, price, station_type)
- Enforce shop's `allowed_categories` setting (drinks-only shop can't add a food category)
- **Done when:** Owner can fully manage their own shop's menu, and it's impossible to see or edit another shop's menu

### Piece 4: POS Order Screen (Staff)
- Build UI: browse products by category, tap to add to cart, adjust quantity, submit order
- Build `orders` and `order_items` tables/migrations
- Build API endpoint to create an order (validates all products belong to staff's own shop)
- **Done when:** A staff member can build a real cart and submit it, and it's saved correctly in the database with the right shop_id

### Piece 5: Station Display Screens
- Build Drink Station screen: shows only order_items where station_type = drink, grouped by order
- Build Kitchen Station screen: shows only order_items where station_type = kitchen, same pattern
- Add "mark ready" button per item, updates `order_items.station_status`
- Add polling (every 3-5 seconds) or WebSocket (Reverb) to auto-refresh the queue without manual reload
- **Done when:** Submitting an order from Piece 4 makes it appear instantly (or within a few seconds) on the correct station screen(s), split correctly if the order has both drinks and food

### Piece 6: Order Status Flow
- Wire up full status flow: pending -> preparing -> ready -> completed
- When all items in an order are marked ready, auto-update the order's overall status
- Add a simple "complete order" action (e.g. cashier marks as picked up/paid)
- **Done when:** An order's status visibly and correctly moves through every stage, viewable from both the POS screen and station screens

### Piece 7: Payments (Simple Cash Tracking)
- Build `payments` table/migration
- On order completion, record payment amount and method (cash only for MVP)
- **Done when:** Every completed order has a matching payment record with the correct amount

### Piece 8: End-of-Day Report
- Build report API endpoint: total revenue, order count, top-selling items, filterable by date
- Build simple report UI for Owner/Admin
- **Done when:** Owner can pick a date and see accurate totals matching the actual orders placed that day

---

## Suggested Build Order

Pieces 1 through 4 are sequential dependencies — you can't skip ahead. Pieces 5, 6, and 7 build directly on Piece 4's order data. Piece 8 depends on Piece 7 existing (reports need real payment data to be meaningful). Realistically: 1 -> 2 -> 3 -> 4 -> 5 -> 6 -> 7 -> 8, no shortcuts, since each piece genuinely needs the one before it.
