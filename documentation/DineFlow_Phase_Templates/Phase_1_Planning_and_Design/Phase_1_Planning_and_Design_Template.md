# Phase 1 Template: Planning and Design
**Project:** DineFlow – Smart Restaurant Management Suite  
**Phase:** 1 – Planning and Design  
**Status:** `[Draft / Completed]`  
**Date:** `[YYYY-MM-DD]`  
**Team Members:** `[Names / IDs]`

---

## 1. Project Overview & Objectives
- Build an integrated MERN Restaurant Management System (RMS) with real-time kitchen updates.
- Core modules:
  1. Platform & Navigation Shell
  2. QR Table Ordering & Reservations
  3. Real-Time KOT (Kitchen Order Ticket) & Order Lifecycle
  4. Billing, Taxes, Discounts & Payments
  5. Admin Sales Analytics, Staff, QR & Inventory Management

## 2. Functional & Non-Functional Requirements
### Functional Requirements
- **FR-01:** User registration, login, and role-based access control.
- **FR-02:** Table QR lookup (`/menu?table=T-01`), menu browsing, search/filtering, and cart with special instructions.
- **FR-03:** Reservation booking with slot conflict checking, seating, and cancellation.
- **FR-04:** Order creation generating unique `orderNumber` and `kotNumber`, updating table to `Occupied`.
- **FR-05:** Kitchen status transitions (`Pending` -> `Preparing` -> `Ready`) and waiter serving (`Served`).
- **FR-06:** Consolidated billing with tax, service charge, discount, payment methods (`Cash`, `Card`, `UPI`), and table reset to `Available`.
- **FR-07:** Admin KPI dashboard (daily/overall sales, payment breakdown, staff/inventory/QR controls).

### Non-Functional Requirements
- **Performance:** Real-time KOT push under 1–2 seconds via Socket.IO.
- **Security:** Passwords hashed, JWT auth, protected routes, CORS & env-based secrets.
- **Usability:** Responsive layout across desktop and mobile QR screens.

## 3. User Roles & Permissions Matrix
| Role | Sample Account | Key Permissions |
| :--- | :--- | :--- |
| Customer | `customer@rms.local` | Browse menu, reserve tables, place QR orders, view own bookings/orders |
| Waiter | `waiter@rms.local` | Manage tables, seat reservations, mark orders `Served`, generate & settle bills |
| Kitchen | `kitchen@rms.local` | View live KOT queue, update order status (`Pending` -> `Preparing` -> `Ready`) |
| Admin | `admin@rms.local` | Full access: sales analytics, menu CRUD, staff accounts, inventory, QR codes |

## 4. UI / UX Design Specification
- **Theme:** Warm editorial restaurant aesthetic (`global.css`), fixed `body::before` background using `/restaurant-bg.jpg` with translucent cards (`backdrop-filter: blur`).
- **Key Screens:** `/login`, `/register`, `/menu`, `/reservations`, `/waiter`, `/kitchen`, `/billing`, `/admin`.
- **Design Notes:** High contrast on cards/tables, sticky navbar, toast notifications for API feedback.

## 5. Database Design (MongoDB Atlas)
- **Collections:** `users`, `categories`, `menuitems`, `tables`, `reservations`, `orders`, `bills`, `inventoryitems`.
- **Key Relationships:**
  - `orders.tableId` -> `tables._id`
  - `orders.items.menuItemId` -> `menuitems._id`
  - `bills.tableId` -> `tables._id`, `bills.orderIds` -> `[orders._id]`
  - `reservations.tableId` -> `tables._id`, `reservations.userId` -> `users._id`

## 6. Sign-Off
- Prepared by: `[Name]` | Reviewed by: `[Mentor / Guide]`
