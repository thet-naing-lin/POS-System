****# CLAUDE.md

This file is read by Claude Code at the start of every session in this project. Keep it short — deep details live in /docs and .claude/rules/.

## Project Purpose

Cold Drink Shop POS — a staff-only point-of-sale system built for two real cold drink shops (different owners). Cashier takes an order on screen, it routes automatically to the right station (drink counter or kitchen), and the owner gets a clear end-of-day report. No paper slips, no walking back and forth.

The system is built to support multiple shops from day one (different owners, separate menus, separate staff), but is NOT a public SaaS product yet — that's a future phase. See /docs/01-project-plan.md for full background.

## Tech Stack

- Frontend: React (Vite) + Tailwind CSS
- Backend: Laravel 11 + Sanctum (token-based auth, REST API)
- Database: MySQL
- Real-time: Laravel Reverb (WebSockets) or simple polling with React Query — not decided yet, default to polling unless told otherwise
- State management: React Query and/or Zustand

## Critical Rule: Shop Data Isolation

Every core table (users, categories, products, orders) has a `shop_id` column. ALL queries must respect shop scoping via Laravel Global Scopes. Never write a query that could leak one shop's data into another shop's view. See .claude/rules/database.md for full schema and scoping rules.

## Roles

- Staff (Cashier): shop-specific login, cannot log into another shop, uses POS/Drink Station/Kitchen Station screens
- Owner/Admin: shop-specific, manages menu/staff/reports for their own shop only
- Super Admin (developer): bypasses shop scoping, cross-shop visibility (Phase 2 feature, not MVP)

Note: "order taker," "drink maker," and "kitchen person" are NOT separate roles — they are all the Staff role, just using different screens filtered by product `station_type`.

## Current Phase

We are building Phase 1 (MVP) only. Do not build offline mode, super admin dashboard, billing, or self-serve signup unless explicitly asked — those are Phase 2/3/4, see /docs/03-phase1-breakdown.md.

## Scope Walls (Do NOT Build)

- No ingredient-level inventory tracking
- No customer-facing app, online ordering, or payment gateway (cash only, marked "paid" manually)
- No complex permission tiers beyond Staff / Owner / Super Admin

## Folder Structure

```
backend/    Laravel API only (routes/api.php)
frontend/   React app (pages/POS, pages/Kitchen, pages/DrinkStation, pages/Dashboard, components/, hooks/, services/)
docs/       Planning docs (project plan, schema, phase breakdown, user-facing docs)
```

## Commands

- Backend dev server: `php artisan serve` (run from /backend)
- Backend migrations: `php artisan migrate` (add `--seed` for test data)
- Frontend dev server: `npm run dev` (run from /frontend)
- Backend tests: `php artisan test`

## Coding Conventions

See .claude/rules/conventions.md for naming and style rules.

## Reference Docs

- /docs/01-project-plan.md — full project plan, roadmap, roles
- /docs/02-database-schema.md — full table definitions
- /docs/03-phase1-breakdown.md — Phase 1 piece-by-piece build order
- /docs/user-facing-overview.md — plain-language overview for non-technical readers (e.g. shop owners)
