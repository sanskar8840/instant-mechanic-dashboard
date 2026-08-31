# Architecture

```text
Browser / React + Vite
        |
        | REST (Axios)
        v
Node.js + Express API  <---->  Socket.IO live events
        |
        | Mongoose
        v
MongoDB Atlas / MongoDB
```

## Key decisions
- **React/Vite** keeps the dashboard lightweight and fast.
- **Express** provides a small, clear API layer suited to the internship scope.
- **MongoDB/Mongoose** fits nested vehicle data and lets the seed script quickly create realistic records.
- **Socket.IO** pushes booking-status changes to open dashboards without full-page reloads.
- **Server-side pagination/filtering** avoids sending all 500+ bookings to the browser.
- **Indexes** on booking date, status, customer, mechanic and service fields improve common operational queries.
- **Rate limiting + Helmet** add baseline API hardening.
