# Chahal Events

Full-stack MERN event management platform for service discovery, portfolio showcases, customer enquiries, and centralized admin management.

## Project Structure

```
chahal events/
├── client/                 # React (Vite) + Tailwind CSS + React Router DOM + Axios + Lucide
│   └── src/
│       ├── components/common/
│       ├── constants/
│       ├── layouts/        # PublicLayout, AdminLayout
│       ├── pages/
│       │   ├── public/     # 15 public pages
│       │   ├── user/       # 4 user auth & Phase 2 portal pages
│       │   └── admin/      # 15 admin panel pages (login + 14 dashboard modules)
│       ├── routes/         # AppRouter (all 34 routes)
│       └── services/       # Axios API instance
└── server/                 # Node.js + Express.js + Mongoose (MongoDB)
    ├── config/db.js
    ├── models/             # 10 Mongoose schema blueprints
    ├── .env.example
    └── server.js
```

## Setup & Running Locally

1. Install dependencies:
   ```bash
   npm run install:all
   ```
2. Configure environment variables:
   - Copy `server/.env.example` to `server/.env` and update `MONGO_URI` and `JWT_SECRET`.
   - Optionally copy `client/.env.example` to `client/.env`.
3. Run the backend (port `5000`):
   ```bash
   npm run dev:server
   ```
4. Run the frontend (port `5173`):
   ```bash
   npm run dev:client
   ```
5. Verify backend health check:
   `GET http://localhost:5000/api/health`
