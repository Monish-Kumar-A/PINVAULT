# PINVAULT — Full Stack Pinterest Inspired Web Application

## Overview

PINVAULT is a modern full stack web application inspired by Pinterest, designed to provide users with an engaging platform to discover, upload, save, and manage visual content. The application focuses on delivering a clean user experience, responsive layouts, scalable backend architecture, and modern UI interactions.

Built with a professional MERN stack architecture, PINVAULT demonstrates complete frontend and backend integration, secure authentication, image upload handling, dynamic post management, and responsive design principles.

---

## Features

### User Authentication

* Secure user registration and login
* JWT-based authentication and authorization
* Protected routes and session handling

### Post Management

* Upload image-based posts
* View dynamic post feed
* Like and save posts
* Comment functionality
* Post detail pages

### User Profile

* Personalized profile page
* View uploaded posts
* Saved and liked posts management
* User avatar-based navigation

### Search & Discovery

* Search functionality
* Category-based filtering
* Infinite scrolling feed

### UI & UX

* Fully responsive mobile-first design
* Modern Pinterest-inspired masonry layout
* Smooth animations and transitions
* Dark/light theme support
* Clean reusable component architecture

---

## Tech Stack

### Frontend

* Next.js
* React.js
* Tailwind CSS
* Framer Motion

### Backend

* Node.js
* Express.js
* MongoDB
* JWT Authentication
* Multer for image uploads

---

## Project Structure

```bash
PINVAULT/
│
├── frontend/
│   ├── src/
│   ├── public/
│   ├── components/
│   ├── app/
│   └── package.json
│
├── backend/
│   ├── src/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   └── package.json
│
└── README.md
```

---

## Installation & Setup

### Clone Repository

```bash
git clone https://github.com/Monish-Kumar-A/PINVAULT.git
```

---

## Backend Setup

```bash
cd backend
npm install
```

Create `.env`

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
CLIENT_URL=http://localhost:3000
```

Run backend server:

```bash
npm run dev
```

---

## Frontend Setup

```bash
cd frontend
npm install
```

Create `.env.local`

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

Run frontend server:

```bash
npm run dev
```

---

## Future Improvements

* Cloudinary image storage
* Real-time notifications
* Follow/unfollow system
* Advanced recommendation engine
* Profile editing features
* AI-powered content suggestions

---

## Author

### Monish Kumar

Full Stack Developer | MERN Stack Enthusiast | UI/UX Focused Developer

GitHub:
https://github.com/Monish-Kumar-A

---

## License

This project is developed for educational and portfolio purposes.
