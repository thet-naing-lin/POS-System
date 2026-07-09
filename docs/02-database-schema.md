# Database Schema Plan

## Core Tables

### shops
- id (PK)
- name
- owner_id (FK -> users.id)
- allowed_categories (e.g. "drinks" or "drinks,food")
- created_at, updated_at

### users
- id (PK)
- shop_id (FK -> shops.id, nullable for super_admin)
- name
- email
- password
- role (enum: staff, owner, super_admin)
- is_super_admin (boolean, quick-check flag)
- created_at, updated_at

### categories
- id (PK)
- shop_id (FK -> shops.id)
- name (e.g. "Drinks", "Snacks")
- type (drink_station or kitchen_station)
- created_at, updated_at

### products
- id (PK)
- shop_id (FK -> shops.id)
- category_id (FK -> categories.id)
- name
- price
- station_type (drink or kitchen) -- drives routing logic
- is_active (boolean)
- created_at, updated_at

### orders
- id (PK) -- UUID in Phase 3 for offline support
- shop_id (FK -> shops.id)
- staff_id (FK -> users.id)
- status (enum: pending, preparing, ready, completed)
- total_amount
- created_at, updated_at

### order_items
- id (PK)
- order_id (FK -> orders.id)
- product_id (FK -> products.id)
- quantity
- price_at_order_time
- station_status (enum: pending, preparing, ready) -- lets drink and kitchen track independently within one order
- created_at, updated_at

### payments
- id (PK)
- order_id (FK -> orders.id)
- amount
- method (enum: cash) -- expand later if online payment is added
- created_at, updated_at

## Key Design Notes

- Every table except `payments` and `order_items` carries a direct `shop_id` column, enforced via a Laravel Global Scope so queries are automatically filtered by the logged-in user's shop.
- `station_type` on `products` is the core routing mechanism — it decides whether an order item shows up on the drink station screen or the kitchen station screen.
- `order_items.station_status` allows one order with mixed items (some drinks, some food) to have each part tracked separately by its own station.
- `super_admin` users have `shop_id = null` and bypass the Global Scope entirely, giving them the cross-shop view needed for Phase 2.
