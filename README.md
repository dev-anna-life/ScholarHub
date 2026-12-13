# ScholarHub Monorepo

This repository contains the active ScholarHub web application and backend API:

- `scholarhub-nextjs/` - Next.js frontend (`scholarhub-web.vercel.app`), including Solomon's HTML design references in `scholarhub-nextjs/design-reference/`.
- `scholarhub-api/` - Node.js / Next.js API Routes + Prisma ORM (`scholarhub-api.vercel.app`).

## Vercel Setup
Both Vercel projects connect to this single repository using their respective **Root Directory**:
- **`scholarhub-web`** -> Root Directory: `scholarhub-nextjs`
- **`scholarhub-api`** -> Root Directory: `scholarhub-api`

## Scripts
- `npm run dev:web` - Start frontend locally
- `npm run dev:api` - Start backend locally
- `npm run build:web` - Production build for frontend
- `npm run build:api` - Production build for backend
