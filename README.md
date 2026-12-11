# Sweet Fusion — Artisan Chocolate & Bakery E-Commerce

Full-stack bakery e-commerce web application structured with separate `frontend/` and `backend/` applications.

## Structure

- `frontend/` — React, Vite, Tailwind CSS v4, React Router, GSAP + ScrollTrigger, Canvas 3D cake walkthrough showcase, and persistent shopping cart (`localStorage`).
- `backend/` — Express.js REST API, Mongoose models (`Category`, `Product`, `Order`, `ContactMessage`, `NewsletterSubscriber`), input validation, and centralized error handling.

## Running Locally

### Frontend
```bash
cd frontend
npm install
npm run dev
```

### Backend
```bash
cd backend
npm install
cp .env.example .env
npm run dev
```
