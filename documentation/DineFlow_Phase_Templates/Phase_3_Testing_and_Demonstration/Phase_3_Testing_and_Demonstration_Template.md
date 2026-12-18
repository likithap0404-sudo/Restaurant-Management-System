# Phase 3 Template: Testing and Demonstration
**Project:** DineFlow – Smart Restaurant Management Suite  
**Phase:** 3 – Testing and Demonstration  
**Status:** `[Pending / Ready for Demo]`

---

## 1. End-to-End Test Cases
| ID | Scenario | Steps | Expected Result | Status |
| :--- | :--- | :--- | :--- | :--- |
| TC-01 | Login & RBAC | Sign in as Customer, Waiter, Kitchen, Admin | Role-appropriate dashboards & guards | `[Pass/Fail]` |
| TC-02 | Reservation Flow | Book slot on `/reservations`, then Seat | `RES-...` created, table -> `Occupied` | `[Pass/Fail]` |
| TC-03 | Place Order & KOT | Select table on `/menu`, add items, submit | `orderNumber` & `kotNumber` returned; KOT appears on `/kitchen` | `[Pass/Fail]` |
| TC-04 | Kitchen -> Waiter Sync | Update `Pending` -> `Preparing` -> `Ready` -> `Served` | Live update via Socket.IO without reload | `[Pass/Fail]` |
| TC-05 | Billing & Reset | Generate bill on `/billing`, pay via UPI/Cash/Card | Totals accurate; table resets to `Available` | `[Pass/Fail]` |
| TC-06 | Admin Analytics | Open `/admin` | Sales KPIs & payment breakdown reflect paid bill | `[Pass/Fail]` |

## 2. Bug & Issue Resolution Log
- **Missing `dotenv` / `node_modules`:** Ran `npm install` inside `backend/` before starting server.
- **Port `5000` `EADDRINUSE` on macOS:** Switched backend `PORT` to `5001` and aligned Vite proxy + Socket.IO client URL.
- **Background image visibility:** Placed `restaurant-bg.jpg` in `frontend/public/` and used fixed `body::before` overlay in `global.css`.
- **Order/KOT debugging:** Verified `tableId`, `isAvailable: true` on seeded menu items, matching proxy port, and `try/catch` error toasts.

## 3. Documentation & Submission Checklist
- [ ] Phase 1 Planning & Design document finalized
- [ ] Phase 2 Development notes & API reference finalized
- [ ] Phase 3 Test results & demo checklist finalized
- [ ] README with setup, seed, and demo credentials included

## 4. Final Demonstration Script (3–5 Minutes)
1. Show architecture & MongoDB Atlas connection.
2. Open `/menu?table=T-01`, place an order, and show instant KOT on `/kitchen`.
3. Advance kitchen status to `Ready`, mark `Served` on `/waiter`.
4. Generate & settle bill on `/billing`, confirm table returns to `Available`.
5. Show updated revenue & payment breakdown on `/admin`.
