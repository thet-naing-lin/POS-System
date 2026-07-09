# Database & Multi-Tenancy Rules

## Core Principle

One MySQL database, shared tables. Every relevant table has a `shop_id` column. A Laravel Global Scope automatically filters every Eloquent query by the logged-in user's shop. This is not optional — every new table involving shop-owned data (products, categories, orders, etc.) must include `shop_id` and register the scope.

## Tables

### shops
- id, name, owner_id (FK users.id), allowed_categories, created_at, updated_at

### users
- id, shop_id (FK shops.id, nullable for super_admin), name, email, password, role (enum: staff, owner, super_admin), is_super_admin (bool), created_at, updated_at

### categories
- id, shop_id (FK shops.id), name, type (drink_station | kitchen_station), created_at, updated_at

### products
- id, shop_id (FK shops.id), category_id (FK categories.id), name, price, station_type (drink | kitchen), is_active, created_at, updated_at

### orders
- id, shop_id (FK shops.id), staff_id (FK users.id), status (pending | preparing | ready | completed), total_amount, created_at, updated_at
- Note: switch id to UUID in Phase 3 (offline support) — not needed yet in Phase 1

### order_items
- id, order_id (FK orders.id), product_id (FK products.id), quantity, price_at_order_time, station_status (pending | preparing | ready), created_at, updated_at

### payments
- id, order_id (FK orders.id), amount, method (cash only for MVP), created_at, updated_at

## Global Scope Rule

Every model with a `shop_id` column must apply a Global Scope that filters by `auth()->user()->shop_id`, EXCEPT when the authenticated user has `is_super_admin = true`, in which case the scope is bypassed entirely.

## Routing Logic

`products.station_type` determines whether an order_item appears on the Drink Station screen or the Kitchen Station screen. This is the single source of truth for order routing — do not introduce a separate routing mechanism.

## Shop-Level Rules

- A drinks-only shop (allowed_categories = "drinks") must never allow creation of a food/kitchen category, and must never display kitchen-station products anywhere in its UI.
- Prices are always shop-specific, even for identically-named products across shops.
