# Phase 2 Template: Development
**Project:** DineFlow – Smart Restaurant Management Suite  
**Phase:** 2 – Development  
**Status:** `[In Progress / Completed]`  
**Stack:** React (Vite), Node.js, Express, MongoDB Atlas (Mongoose), Socket.IO

---

## 1. Environment & Configuration
- **Backend (`backend/.env`):** `NODE_ENV`, `PORT` (e.g., `5001` on macOS if `5000` conflicts), `MONGO_URI`, `JWT_SECRET`, `JWT_EXPIRES_IN`, `CLIENT_URL`, `DEFAULT_TAX_RATE`, `DEFAULT_SERVICE_CHARGE_RATE`.
- **Frontend Proxy (`frontend/vite.config.js`):** Proxy `/api` and `/socket.io` (with `ws: true`) to the active backend port.
- **Database Seeding:** `npm run seed` populates users, categories, menu items, tables, and initial records.

## 2. Backend APIs Summary
| Module | Endpoint Examples | Auth / Role | Purpose |
| :--- | :--- | :--- | :--- |
| Auth | `POST /api/auth/login`, `POST /api/auth/register` | Public | Issue JWT & profile |
| Menu | `GET /api/menu`, `POST /api/menu` | Public / Admin | Browse & manage dishes |
| Tables & QR | `GET /api/tables`, `PATCH /api/tables/:id` | Staff / Admin | Table availability & QR codes |
| Reservations | `GET /api/reservations`, `POST /api/reservations` | Auth | Book, seat, cancel reservations |
| Orders & KOT | `POST /api/orders`, `PATCH /api/orders/:id/status` | Auth / Staff | Create order + KOT, emit Socket events |
| Billing | `POST /api/billing/generate`, `POST /api/billing/:id/pay` | Staff / Admin | Calculate totals, record payment |
| Admin | `GET /api/admin/summary` | Admin | Sales KPIs, payment split, inventory |

## 3. Authentication & RBAC Implementation
- Axios interceptor attaches `Authorization: Bearer <token>`.
- Backend `protect` middleware verifies JWT; `authorize(...roles)` enforces role boundaries.

## 4. React Frontend Architecture
- **Context:** `AuthContext`, `SocketContext` (connects to `VITE_SOCKET_URL` or active backend URL).
- **Pages:** `MenuPage`, `ReservationsPage`, `WaiterDashboard`, `KitchenDashboard`, `BillingPage`, `AdminDashboard`.
- **Error Handling:** Wrap mutations (`submitOrder`, status updates) in `try/catch` and surface `err.response?.data?.message` via toast.

## 5. Real-Time API & Socket.IO Integration
- Emitted/listened events: `kot:generated`, `order:status-updated`, `table:updated`, `bill:settled`.
- Verify client joins/receives events without manual page reloads.

## 6. Phase 2 Deliverables Checklist
- [ ] `.env` configured and Atlas connection verified
- [ ] Seed script executed cleanly
- [ ] All REST endpoints tested in Postman/curl or UI
- [ ] Socket.IO live sync verified across two browser tabs
