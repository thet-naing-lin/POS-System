# Cold Drink Shop POS — Project Overview

*A simple guide to what this system does, how it works, and what's coming next.*

## What This Is

A digital point-of-sale (POS) system built for cold drink shops. It replaces paper order slips with a screen-based system: an order is taken once, it goes straight to the right station (drinks or kitchen), and at the end of the day the owner sees exactly how much money came in — no more sorting through piles of paper.

## Core Features

- **One-screen ordering** — staff take an order by tapping items on screen, no handwriting, no walking order slips between counters
- **Automatic order routing** — drink orders go to the drink station screen, food orders go to the kitchen screen, automatically and instantly
- **Live order status** — every order moves visibly through Pending → Preparing → Ready → Completed, so nobody has to ask "is it ready yet?"
- **Separate shop menus** — each shop has its own products and prices; a drinks-only shop simply never sees food items, a drinks-and-food shop sees both
- **Staff accounts per shop** — each staff member logs in and only ever sees their own shop's orders and menu
- **End-of-day sales report** — the owner picks a date and instantly sees total revenue, number of orders, and the best-selling items
- **Built for multiple shops** — designed from day one to safely run two (or more) shops with different owners, without their data ever mixing

## User Flow

### 1. Staff logs in
Each staff member has their own account, tied to one specific shop. They cannot accidentally (or intentionally) log into a different shop's system.

### 2. Taking an order
A staff member opens the order screen, taps the items a customer wants (drinks, food, or both), and submits. The order is saved instantly — no paper involved.

### 3. Order routing happens automatically
The moment an order is submitted, it's split by item type: drink items appear on the Drink Station screen, food items appear on the Kitchen Station screen. Each station only sees what's relevant to them.

### 4. Preparing and marking ready
Whoever is making drinks or cooking food marks each item "ready" on their screen as they finish it. The person who took the order can see this status update live, without needing to shout across the shop or walk over to check.

### 5. Completing the order
Once everything is ready and handed to the customer, the order is marked complete and the payment is recorded (cash, for now).

### 6. Checking the day's performance
At any point — especially at closing time — the owner opens the report screen, picks a date, and instantly sees total sales, how many orders came in, and which items sold the most. No manual counting of paper slips.

## Technology Stack

*(For reference — this section is technical, included for transparency)*

| Part of the System | Technology Used | What It Does |
|---|---|---|
| What customers/staff see on screen | React + Tailwind CSS | The actual order screens, station screens, and reports |
| The "brain" behind the scenes | Laravel (PHP framework) | Handles logins, saves orders, calculates reports |
| Where the data is stored | MySQL | Stores every shop's menu, orders, and sales history safely |
| Keeping screens up to date | Real-time updates (WebSockets or auto-refresh) | Makes sure a new order shows up on the drink/kitchen screen within seconds, without needing to refresh the page |

## Phased Roadmap

The system is being built in stages, starting with the essentials and adding more capability over time.

### Phase 1 — Core System (In Progress)
The essential day-to-day tool: staff login, order taking, automatic station routing, live order status, and the end-of-day report. This is what gets used in the real shops first.

### Phase 2 — Multi-Shop Overview
A dashboard that lets the person managing multiple shops see performance across all of them at once, and add new shops to the system.

### Phase 3 — Works Without Internet
The order-taking screen will keep working even if the internet connection drops, automatically syncing everything back once the connection returns. Useful for shops with unreliable internet.

### Phase 4 — Future: Offering This to Other Shop Owners
Longer-term possibility of turning this into a product other shop owners can sign up for and use themselves, with billing and self-service setup. Not a current priority — this depends on how well Phase 1-3 perform in real use first.

---

*This document is a living overview and will be updated as the project develops.*
