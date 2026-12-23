# Team Roles and Contributions

GearRig, CS344 Web Engineering group project 2026, NUST SEECS.

This document has two parts. The first divides the project into three areas, with one responsible member each. The second shows what the Git history records.

## 1. Areas of responsibility

The responsible member explains the area in the viva, answers questions about it and handles changes to it. Every member is still expected to understand the whole system.

### Zainab Mobin: events, requests and approval

- **Features:** events, event-linked checkout, approval and rejection, My Orders, catalogue and cart
- **Backend:** `eventRoutes.js`, `checkoutRoutes.js`, `eventService.js`, `orderService.js`, and approve and reject in `fulfilmentService.js`
- **Frontend:** `Events.jsx`, `Cart.jsx`, `Catalogue.jsx`, `MyOrders.jsx`, `EventForm.jsx`, `OrderCard.jsx`
- **Tests:** `events.test.js`, `checkout.test.js`
- **Report:** sections 1 to 3

### Muhammad Hammad Butt: packing, returns and reconciliation

- **Features:** packing checklist, handover, partial and full returns, cancellation with stock restored, stock reconciliation
- **Backend:** `staffRoutes.js`, `fulfilmentService.js`, `inventoryService.js`, and the `BorrowOrder`, `ReturnLog` and `StockAdjustment` models
- **Frontend:** `StaffDashboard.jsx`, `StaffOrder.jsx`, `StaffStock.jsx`, `PackingChecklist.jsx`, `ReturnForm.jsx`, `AdjustStockForm.jsx`
- **Tests:** `fulfilment.test.js`, `inventory.test.js`
- **Report:** sections 4, 7 and 8

### Haroon Abid: accounts, security, equipment and deployment

- **Features:** registration, login and logout, session storage, rate limiting, security headers, equipment management, hosting
- **Backend:** `userRoutes.js`, `productRoutes.js`, `authService.js`, `productService.js`, `config/session.js`, and `middleware/`
- **Frontend:** `Register.jsx`, `Login.jsx`, `ProductForm.jsx`, `authApi.js`, `apiClient.js`
- **Tests:** `account.test.js`, `login.test.js`, `products.test.js`
- **Deployment:** `react-frontend/vercel.json`, `render.yaml`
- **Report:** sections 5, 6, 9 and 10

Sections 11 to 13 of the report are shared.

## 2. What the Git history records

### Starting point: Assignments 1 to 3

Zainab Mobin designed and built the original application alone. This includes the catalogue, cart, checkout with stock deduction, both login pages, the first staff dashboard, the order and return data models, and the visual design. Zainab's commits are on the branches `assignment1`, `assignment2` and `assignment3`.

### Group project phase

The commits after Assignment 3 were made from Muhammad Hammad Butt's account, `hammdcodez`, with the help of Claude Code. They cover all three areas above:

- `22557ee`: split the app from the server so that tests can start it
- `bb433b1`: packing, return, cancellation and reconciliation services
- `3e8ddf8`: staff fulfilment and inventory routes with tests
- `292fa7c`: staff packing, return and stock screens
- `d7edf12`: events, rejection, accounts, session security and equipment API with tests
- `8609e10`: student events, orders and registration screens, equipment forms, responsive fixes
- `c1747c1`: catalogue contrast and button names, Render file
- `53d6f58`: README, report, screenshots and design note
- `e97cbcb`: phone, tablet and home page layout fixes
- `4439b69`: Vercel configuration and deployment steps

Later commits are in the history of the branch `web-project`:

```bash
git log --format="%h %an %ad %s" --date=short origin/assignment3..origin/web-project
```
