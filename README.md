# GFC Showcase

![License](https://img.shields.io/badge/license-Proprietary-red.svg) ![Status](https://img.shields.io/badge/status-Private-critical.svg)

**A premium, scroll-driven e-commerce showcase for GFC's home appliance lineup** — ceiling fans, pedestal & bracket fans, air coolers, washing machines, dryers, air purifiers, and geysers.

The project is built as a three-tier application: a **Next.js 14** storefront with cinematic GSAP-powered product experiences, an **Express** caching/proxy middleware layer, and a **Django REST Framework** backend that serves as the single source of truth for product, contact, and newsletter data.

---

## ✨ Features

- **Immersive product experiences** — dedicated scroll-driven pages (`/experience/fans`, `/experience/coolers`, `/experience/washing-machines`) built with GSAP for cinematic storytelling per category.
- **Full product catalog** — browsable by category, with search, ordering, and featured-product curation powered by Django REST Framework's filtering backends.
- **Dynamic product detail pages** — specifications, features, pricing (PKR/USD), ratings, and related-product recommendations.
- **Contact & newsletter capture** — REST endpoints backed by Django models, exposed through the middleware with rate limiting and validation.
- **Resilient middleware layer** — Express sits between the frontend and Django, adding response caching (`node-cache`), CORS policy enforcement, security headers (`helmet`), request rate limiting, and structured logging (`morgan`).
- **Polished, brand-consistent UI** — a custom design system (gold/cream gradient palette, glassmorphism surfaces, refined typography) implemented with Tailwind CSS.
- **Automated release packaging** — a GitHub Actions workflow builds a distributable release ZIP on demand.

---

## 🏗️ Architecture

```
┌─────────────────┐      ┌──────────────────────┐      ┌───────────────────┐
│   Next.js 14     │ ───▶ │   Express Middleware  │ ───▶ │  Django + DRF API  │
│  (localhost:3000)│      │   (localhost:5000)    │      │  (localhost:8000)  │
│                  │      │                       │      │                    │
│  React 18, GSAP, │      │  Caching, CORS,       │      │  Products,         │
│  Tailwind, SWR,  │      │  Rate Limiting,       │      │  Contact,          │
│  Zustand         │      │  Security Headers     │      │  Newsletter        │
└─────────────────┘      └──────────────────────┘      └───────────────────┘
```

The frontend can also talk directly to the Django API for local development (see `NEXT_PUBLIC_API_URL` in `.env.local`), with the Express middleware available as a production-grade caching/security layer in front of it.

---

## 🧰 Tech Stack

| Layer          | Technology                                                                 |
|----------------|-----------------------------------------------------------------------------|
| Frontend       | Next.js 14, React 18, TypeScript, Tailwind CSS, GSAP, Framer Motion, Zustand, SWR |
| Middleware     | Express, Helmet, CORS, express-rate-limit, node-cache, Morgan, Axios       |
| Backend        | Django 4.2, Django REST Framework, django-filter, drf-spectacular, django-cors-headers |
| Database       | SQLite (development) — swappable via `psycopg2` for PostgreSQL in production |
| Tooling        | ESLint, Prettier, GitHub Actions (release packaging)                       |

---

## 📁 Project Structure

```
GFC/
├── gfc-showcase-production/
│   ├── frontend/          # Next.js 14 application
│   │   ├── src/app/       # App Router pages (home, products, experiences, product detail)
│   │   ├── src/components/# Navbar, Hero, ProductCard, Footer, ContactForm, etc.
│   │   └── src/lib/       # API client, animation helpers, product data utilities
│   ├── middleware/        # Express caching/proxy layer (server.ts)
│   ├── backend/           # Django REST API (products, contact, newsletter)
│   │   └── api/           # Models, serializers, views, URL routing
│   ├── setup.sh / setup.bat
├── index.html, css/, js/, pages/   # Legacy static prototype
└── README.md
```

---

## 🔌 API Overview

All endpoints are served by Django (`/api/`) and mirrored through the Express middleware with caching:

| Method | Endpoint                          | Description                          |
|--------|------------------------------------|---------------------------------------|
| GET    | `/api/products`                   | List all active products (filter/search/order) |
| GET    | `/api/products/featured`          | Curated featured products             |
| GET    | `/api/products/by-category`       | Products grouped by category          |
| GET    | `/api/products/:id`               | Full product detail                   |
| GET    | `/api/products/:id/related`       | Related product recommendations       |
| POST   | `/api/contact`                    | Submit a contact inquiry              |
| POST   | `/api/newsletter`                 | Subscribe an email to the newsletter  |

Product categories: Ceiling Fan, Pedestal Fan, Bracket Fan, Exhaust Fan, Air Cooler, Washing Machine, Dryer, Air Purifier, Geyser.

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- Python 3.11+
- npm

### Quick setup

Windows:
```bash
cd gfc-showcase-production
setup.bat
```

macOS/Linux:
```bash
cd gfc-showcase-production
./setup.sh
```

### Manual setup

**1. Backend (Django)**
```bash
cd gfc-showcase-production/backend
python -m venv venv
venv\Scripts\activate          # venv/bin/activate on macOS/Linux
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver 8000
```
Backend: http://localhost:8000 · Admin: http://localhost:8000/admin · API docs: http://localhost:8000/api/docs

**2. Middleware (Express)**
```bash
cd gfc-showcase-production/middleware
npm install
npm run dev
```
Middleware: http://localhost:5000

**3. Frontend (Next.js)**
```bash
cd gfc-showcase-production/frontend
npm install
npm run dev
```
Frontend: http://localhost:3000

### Environment variables

`frontend/.env.local`:
```
NEXT_PUBLIC_API_URL=http://localhost:8000/api
NEXT_PUBLIC_DJANGO_URL=http://localhost:8000/api
NEXT_PUBLIC_SITE_NAME=GFC Showcase
NEXT_PUBLIC_SITE_DESCRIPTION=Authentic GFC Products - Ceiling Fans, Air Coolers, Washing Machines
NODE_ENV=development
```

`middleware/.env` and `backend/.env` hold their respective service configuration (Django secret key, CORS origins, Django API URL for the proxy, cache TTL, etc.) and are intentionally excluded from version control.

---

## 📦 Releases

A GitHub Actions workflow (`.github/workflows/release-zip.yml`) packages the project into a distributable ZIP artifact for release.

---

## 📝 License

**Copyright © 2026 GFC South Punjab Distribution. All Rights Reserved.**

This is proprietary, closed-source software developed as the official website for GFC South Punjab Distribution. No part of this repository — including source code, design, and content — may be copied, modified, distributed, or reused without prior written permission from the copyright holder. See [LICENSE](LICENSE) for full terms.
