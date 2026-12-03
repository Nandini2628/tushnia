# TUSHNIA — Handmade With Love, Made to Make You Smile

A real handmade products e-commerce storefront for **TUSHNIA**, an Indian boutique brand inspired by Nandini and Tushar.

## Tech Stack
- **Frontend:** React.js, Vite, Tailwind CSS, React Router, Lucide React
- **Hosting (Planned):** Cloudflare Pages
- **Backend (Ready for Integration):** Python 3.13, FastAPI, SQLAlchemy, Pydantic, SQLite (local) / Managed PostgreSQL (production)

## Local Setup (Frontend)
```bash
cd frontend
cp ../.env.example .env
npm install
npm run dev
```

## Build for Cloudflare Pages
- **Build command:** `npm run build`
- **Build output directory:** `dist`
- **Root directory:** `frontend`

## Configuration
All business contact details (WhatsApp number, email, UPI ID, Instagram handle, shipping charges) are configurable via `.env` (`VITE_*` variables) and are never hardcoded as fake real-world details.
