# Coding Conventions

## Backend (Laravel)

- Follow Laravel naming defaults: snake_case for DB columns, PascalCase for models, plural snake_case for tables.
- All API routes live under `routes/api.php`, versioned if it makes sense (e.g. `/api/v1/...`). Make phase 1 to version 1.0, then version 2.0 for phase 2/3/4 features.
- Controllers are thin — business logic goes in Service classes or Form Requests, not directly in controllers.
- Every controller method touching shop-owned data must rely on the Global Scope, never manually filter shop_id in ad-hoc queries unless bypassing as super_admin.
- Use Laravel Form Requests for validation, not inline validation in controllers.

## Frontend (React)

- Functional components only, hooks-based.
- Folder-by-feature: `pages/POS/`, `pages/DrinkStation/`, `pages/KitchenStation/`, `pages/Dashboard/`.
- Shared UI pieces go in `components/`, reusable logic in `hooks/`.
- API calls centralized in `services/api.js`, not scattered inline in components.
- Tailwind utility classes directly in JSX; avoid custom CSS files unless truly necessary.
- Use React Query for server state (orders, products), avoid mixing with local component state unnecessarily.

## General

- Commit messages: short, present tense (e.g. "Add order creation endpoint", not "Added" or "Adding").
- Keep MVP scope in mind — flag anything that resembles Phase 2/3/4 work (offline sync, super admin, billing) before building it.
