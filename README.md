# Instant Mechanic — Live Operations Dashboard

A production-style full-stack operations dashboard for monitoring vehicle-service bookings, mechanics, customers and revenue. Built for the Instant Mechanic Full Stack Developer Intern technical assignment.

## Features
- Live KPI dashboard: total/today/completed/pending/cancelled bookings, revenue, active mechanics, new customers
- 7-day booking and revenue charts
- Booking status and service-category breakdowns
- Booking table with search, filtering, sorting and server-side pagination
- Booking status updates with Socket.IO live refresh
- Mechanics page with availability, jobs completed, rating and current/last booking
- Customers page with booking counts and completed-service spend
- Loading, error and empty states
- Responsive desktop/mobile layout
- MongoDB seed data: 560 bookings, 80 customers, 24 mechanics
- Basic security: Helmet + API rate limiting

## Tech Stack
**Frontend:** React, Vite, React Router, Axios, Recharts, Socket.IO Client, Lucide Icons

**Backend:** Node.js, Express, Mongoose, Socket.IO, Helmet, express-rate-limit

**Database:** MongoDB / MongoDB Atlas

**Deployment target:** Vercel (frontend), AWS EC2 or suitable AWS service (backend)

## Local Setup
### 1. Database
Run local MongoDB or create a MongoDB Atlas cluster.

### 2. Backend
```bash
cd backend
cp .env.example .env
npm install
npm run seed
npm run dev
```
Windows PowerShell alternative: `Copy-Item .env.example .env`

Backend: `http://localhost:5000`

### 3. Frontend
Open a second terminal:
```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```
Windows PowerShell alternative: `Copy-Item .env.example .env`

Frontend: `http://localhost:5173`

## Environment Variables
Backend `.env`:
```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/instant_mechanic
CLIENT_URL=http://localhost:5173
```

Frontend `.env`:
```env
VITE_API_URL=http://localhost:5000/api
VITE_SOCKET_URL=http://localhost:5000
```

## API Documentation
See [API_DOCS.md](./API_DOCS.md).

## Architecture
See [ARCHITECTURE.md](./ARCHITECTURE.md).

## Deployment
### Frontend — Vercel
1. Push repository to GitHub.
2. Import the repository in Vercel and choose `frontend` as Root Directory.
3. Add `VITE_API_URL=https://YOUR_BACKEND_DOMAIN/api`.
4. Add `VITE_SOCKET_URL=https://YOUR_BACKEND_DOMAIN`.
5. Deploy.

### Backend — AWS EC2 (simple option)
1. Launch an Ubuntu EC2 instance and allow inbound HTTP/HTTPS plus SSH.
2. Install Node.js 20, Git and Nginx.
3. Clone the repository and enter `backend`.
4. Create `.env` with MongoDB Atlas URI and the deployed Vercel origin in `CLIENT_URL`.
5. Run `npm ci` then use PM2: `pm2 start server.js --name instant-mechanic-api`.
6. Reverse proxy Nginx to `localhost:5000`.
7. Add HTTPS using Certbot or place the API behind an HTTPS-capable AWS service.

## AI Usage (edit this honestly before submission)
AI tools were used as an engineering assistant for planning, UI scaffolding, code review/debugging, sample-data generation and documentation. The candidate should review and understand all submitted code and update this paragraph so it exactly reflects what was personally modified or implemented.

## What I am most proud of (sample — personalize before submitting)
I am most proud of connecting operational metrics to real MongoDB data and making booking-status changes propagate live through Socket.IO. The dashboard stays useful with 500+ records because filtering and pagination are handled by the API rather than hardcoding data in the frontend.

## Submission Checklist
- [ ] Replace sample AI-usage wording with your truthful version
- [ ] Push to your own GitHub repository
- [ ] Deploy frontend and backend
- [ ] Confirm all public URLs in an incognito window
- [ ] Add live URLs to this README
- [ ] Test status change and Socket.IO update
- [ ] Send GitHub, Vercel, backend and API docs links in the submission email
