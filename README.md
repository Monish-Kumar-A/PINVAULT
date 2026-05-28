# PinFlow - Full Stack Pinterest-Inspired App

This project includes:

- `frontend`: Next.js (App Router + Tailwind CSS)
- `backend`: Node.js + Express + MongoDB + JWT auth

## Implemented Features

- Responsive homepage with masonry feed
- Infinite scrolling feed with search + category filter
- Authentication (register/login/me)
- Post details page
- User profile page
- Post upload with image handling (multer)
- Like, save/unsave, and comment APIs with frontend integration

## Quick Start

### 1) Backend

```bash
cd backend
cp .env.example .env
# update MONGO_URI and JWT_SECRET
npm install
npm run dev
```

### 2) Frontend

```bash
cd frontend
cp .env.example .env.local
npm install
npm run dev
```

Frontend runs on `http://localhost:3000` and backend runs on `http://localhost:5000`.

## Core API Routes

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me`
- `GET /api/posts`
- `GET /api/posts/:id`
- `POST /api/posts` (auth + multipart `image`)
- `POST /api/posts/:id/like` (auth)
- `POST /api/posts/:id/save` (auth)
- `POST /api/posts/:id/comment` (auth)
- `GET /api/users/:id`
- `PUT /api/users/me/update` (auth)
