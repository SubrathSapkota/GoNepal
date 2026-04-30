# Travellers — MERN Stack Travel App

Discover extraordinary destinations, plan unforgettable journeys, and connect with a global community of explorers.

## Tech Stack

| Layer     | Technology                            |
|-----------|---------------------------------------|
| Frontend  | React 19, Vite, Tailwind CSS v4, React Router v6 |
| Backend   | Node.js, Express 5, REST API          |
| Database  | MongoDB + Mongoose                    |
| Auth      | JWT + bcryptjs                        |
| Deploy    | Vercel (frontend) · Render (backend)  |

---

## Project Structure

```
travellers/
├── client/          # React frontend (Vercel)
│   ├── src/
│   │   ├── components/   # Navbar, Footer, shared UI
│   │   ├── layouts/      # Page layouts
│   │   ├── pages/        # Route-level pages
│   │   └── main.jsx
│   ├── .env
│   └── vite.config.js
│
└── server/          # Express backend (Render)
    ├── src/
    │   ├── config/       # DB connection
    │   ├── controllers/  # Route handlers
    │   ├── middleware/    # Auth, error handler
    │   ├── models/       # Mongoose schemas
    │   ├── routes/       # API routes
    │   └── index.js      # Entry point
    └── .env
```

---

## Getting Started

### Prerequisites
- Node.js ≥ 18
- MongoDB running locally (Compass or `mongod`)

### 1. Clone & Install

```bash
# Frontend
cd client && npm install

# Backend
cd server && npm install
```

### 2. Environment Variables

Copy `.env.example` to `.env` in both `client/` and `server/` and fill in your values.

### 3. Run Development Servers

```bash
# Terminal 1 — Backend (port 5000)
cd server && npm run dev

# Terminal 2 — Frontend (port 5173)
cd client && npm run dev
```

Visit `http://localhost:5173`

---

## API Endpoints

| Method | Endpoint                          | Auth     | Description          |
|--------|-----------------------------------|----------|----------------------|
| POST   | `/api/auth/register`              | —        | Register user        |
| POST   | `/api/auth/login`                 | —        | Login user           |
| GET    | `/api/auth/me`                    | Bearer   | Get current user     |
| GET    | `/api/destinations`               | —        | List destinations    |
| GET    | `/api/destinations/:id`           | —        | Get single dest.     |
| POST   | `/api/destinations`               | Admin    | Create destination   |
| PUT    | `/api/destinations/:id`           | Admin    | Update destination   |
| DELETE | `/api/destinations/:id`           | Admin    | Delete destination   |
| POST   | `/api/destinations/:id/reviews`   | Bearer   | Add review           |
| GET    | `/api/trips`                      | Bearer   | My trips             |
| POST   | `/api/trips`                      | Bearer   | Create trip          |
| PUT    | `/api/trips/:id`                  | Bearer   | Update trip          |
| DELETE | `/api/trips/:id`                  | Bearer   | Delete trip          |

---

## Deployment

### Frontend → Vercel
1. Push `client/` to GitHub
2. Import project in Vercel
3. Set `VITE_API_URL` environment variable to your Render backend URL

### Backend → Render
1. Push `server/` to GitHub
2. Create a new **Web Service** on Render
3. Build command: `npm install`
4. Start command: `npm start`
5. Add environment variables from `server/.env.example`
