# Real Estate Agent Management System (Multi-Platform)

A complete management system for real estate development and brokerage agents. It enables agents to create, edit, and manage building and land cases, and manage customers, activities, and deals. The system is multi-platform via a PWA web app and a RESTful backend.

## Tech Stack
- API: TypeScript, Express, Prisma, SQLite, Zod, JWT, Swagger
- Web: Next.js (App Router) + TypeScript, Tailwind CSS, PWA (next-pwa)
- Data: Prisma ORM with SQLite (dev) — can switch to Postgres/MySQL in prod
- Workspace: npm workspaces, concurrently

## Features
- Auth: email/password login with JWT
- Users (agents)
- Customers (clients)
- Properties (buildings)
- Land parcels (lands)
- Basic activities and notes
- Search, pagination, filtering (API-level)
- Swagger API docs
- PWA installable web app (desktop/mobile browsers)

## Monorepo
- `server`: REST API with Prisma and SQLite
- `web`: Next.js PWA frontend

## Quick Start

Prerequisites: Node.js 18+, npm 9+

```bash
# from repo root
npm install

# initialize database and seed
npm run db:setup

# start both api and web in dev mode
npm run dev
```

Then open:
- API: http://localhost:4000
- Swagger docs: http://localhost:4000/docs
- Web App: http://localhost:3000

### Environment
- `server/.env`:
```
DATABASE_URL="file:./dev.db"
JWT_SECRET="replace-with-a-long-random-secret"
PORT=4000
```

### Prisma
```bash
npm run db:migrate   # run migrations
npm run db:seed      # seed data
```

## Production Notes
- Replace SQLite with Postgres/MySQL by updating `DATABASE_URL` and Prisma schema provider
- Configure reverse proxy/HTTPS
- Build static web and run API via a process manager

## Roadmap
- Role-based access control, organization/teams
- Advanced search and reporting
- File storage (S3, GCS) and CDN
- Calendar and scheduling
- Map integration and geo search
- Mobile app (Expo/React Native) or Desktop app (Tauri) sharing same API
