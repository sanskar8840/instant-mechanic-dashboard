# API Documentation

Base URL (local): `http://localhost:5000/api`

## Health
`GET /health`

## Dashboard
`GET /dashboard`
Returns KPI metrics, 7-day booking/revenue trends, status/category breakdowns, and recent bookings.

## Bookings
`GET /bookings?page=1&limit=12&search=&status=&service=&sort=bookingDate&order=desc`

Supported filters:
- `search`: booking ID, vehicle, service; customer/mechanic fallback search
- `status`: Pending, Assigned, Mechanic On The Way, Completed, Cancelled
- `service`: category (Tyre, Battery, Towing, Engine, Repair, Maintenance, Brakes)
- `sort`: bookingDate, amount, status, bookingId
- `order`: asc or desc

`GET /bookings/:id`

`PATCH /bookings/:id/status`
Body:
```json
{ "status": "Completed" }
```
After a successful update, the backend emits a Socket.IO `booking:updated` event.

## Mechanics
`GET /mechanics`
Returns mechanic profile, availability, jobs completed, rating, and current/last booking.

## Customers
`GET /customers`
Returns customer details plus booking count and completed-service spend.
