# Coy — Discover & Matches Assessment

A standalone Next.js application implementing a swipe-based social discovery experience (**Discover**), a confirmed mutual **Matches** view, and a placeholder **Home** tab, built for the Coy Discover Tab assessment.

---

## Tech Stack

- **Framework:** Next.js 16 (App Router), React 19, TypeScript
- **Styling:** Tailwind CSS v4 (neo-brutalist Coy theme tokens in `src/app/globals.css`)
- **Animations & Gestures:** Motion (`motion/react`)
- **Database & ORM:** SQLite + Prisma (`@prisma/client` & `@prisma/adapter-better-sqlite3`)
- **Validation & HTTP:** Zod, Axios, Lucide React

---

## Features

### Discover (`/discover`)
- Displays one profile card at a time with photo, name, age, city, bio, and interest pills.
- Supports **drag-to-swipe** gestures on mobile/touch and **Pass / Like** action buttons on tablet/desktop.
- Shows live `LIKE` / `PASS` badges during drag, smooth exit transitions, and prevents duplicate or race-condition submissions.
- Persists every swipe to SQLite; previously swiped profiles never reappear on reload.
- Displays a **"It's a match!"** modal when both users have swiped `LIKE` on each other.
- Handles loading, API error + retry, and exhausted-feed empty states.

### Matches (`/matches`)
- Displays confirmed mutual matches in a mobile-first 2-column grid (`3-column` on `md:`+).
- Clicking any match card opens a detail dialog with the full profile card.
- Includes loading skeleton, error + retry, and empty states.

### Home (`/home`)
- Minimal placeholder tab alongside Discover and Matches. Root (`/`) redirects to `/discover`.

### Privacy & Data Integrity
- **No non-mutual like leaks:** Incoming likes are never exposed in `/api/feed`, `/api/matches`, `/api/swipe`, or the UI. Reciprocal likes are checked strictly inside the database transaction on `POST /api/swipe`.
- **Database constraints:** `Swipe` enforces `@@unique([swiperId, targetId])` and `Match` enforces `@@unique([user1Id, user2Id])` with sorted user IDs so matches are never duplicated.

---

## API Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/api/feed` | Returns profiles the demo user (`demo-current-user`) has not swiped on yet, excluding themselves. |
| `POST` | `/api/swipe` | Validates `{ targetId, action: "LIKE" \| "PASS" }`, persists the swipe, checks for a reciprocal `LIKE` in a transaction, and returns `{ matched: true, match }` only when mutual (otherwise `{ matched: false }`). Rejects self-swipes (`400`), missing profiles (`404`), and duplicate swipes (`409`). |
| `GET` | `/api/matches` | Returns confirmed mutual matches for the demo user from the `Match` table only. |

All endpoints set `Cache-Control: no-store` so reloads always reflect the latest database state.

---

## Local Setup Guide

### 1. Install dependencies
```bash
npm install
```

### 2. Configure environment variables
Create a `.env` file in the project root (if not already present):
```env
DATABASE_URL="file:./dev.db"
```

### 3. Run database migrations & generate Prisma client
This project uses `prisma7.config.ts`:
```bash
npx prisma migrate deploy --config prisma7.config.ts
npx prisma generate --config prisma7.config.ts
```

### 4. Seed the database
The seed script (`prisma/seed.ts`) is idempotent and creates the demo user (`demo-current-user`), 30+ mock profiles, and incoming `LIKE` swipes toward the demo user for testing matches:
```bash
npx prisma db seed --config prisma7.config.ts
```
*(Alternatively, run directly with `npx tsx prisma/seed.ts`.)*

### 5. Start the development server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser (automatically redirects to `/discover`).

---

## Useful Scripts

- `npm run dev` — Start the Next.js development server
- `npm run build` — Create an optimized production build
- `npm run start` — Start the production server
- `npm run lint` — Run ESLint
