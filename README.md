# Lumière Beauty Studio

![React](https://img.shields.io/badge/React-18-149eca?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5-646cff?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-38bdf8?logo=tailwindcss&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-Postgres-3ecf8e?logo=supabase&logoColor=white)

A single-page marketing site for **Lumière Beauty Studio**, a premium hair, skin, bridal, and wellness salon in Indiranagar, Bangalore — with an animated 3D background and an online appointment-request form backed by Supabase.

## Features

- **Animated hero & sections** — scroll-triggered fade/slide-in reveals via a lightweight custom `Reveal` component (no animation library required)
- **3D ambient background** — floating orbs, a drifting particle field, and a glowing torus knot rendered with React Three Fiber / Three.js
- **Service showcase** — four signature services (hair, skin, bridal, wellness), each with an included-in-package list and a dedicated call to action
- **Appointment booking form** — client-side validation, submits directly to a Supabase table, with loading / success / error states
- **Responsive nav** — scroll-aware sticky header with a mobile hamburger menu
- **Editorial dark + gold design system** — custom Tailwind color palette and typography (Cormorant Garamond + Jost)

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | React 18 + TypeScript |
| Build tool | Vite 5 |
| Styling | Tailwind CSS 3 (custom theme in `tailwind.config.js`) |
| 3D / graphics | `@react-three/fiber`, `@react-three/drei`, `three` |
| Backend | Supabase (Postgres + Row Level Security) via `@supabase/supabase-js` |
| Icons | `lucide-react` |
| Linting | ESLint 9 (flat config) + `typescript-eslint` |

> `framer-motion` is listed in `package.json` but isn't currently imported anywhere — scroll animation today runs on the custom `Reveal` component plus Tailwind's `animate-*` utilities.

## Project Structure

```
├─ src/
│  ├─ components/
│  │  ├─ Navbar.tsx          Sticky header, scroll-aware, mobile menu
│  │  ├─ Hero.tsx            Landing headline + primary CTAs
│  │  ├─ Intro.tsx           About copy, trust badges, testimonial
│  │  ├─ Services.tsx        Service cards (hair / skin / bridal / wellness)
│  │  ├─ MidPageCta.tsx      Free-consultation callout
│  │  ├─ BookingSection.tsx  Booking form + location/contact panel
│  │  ├─ BookingForm.tsx     Form logic + Supabase insert
│  │  ├─ Background3D.tsx    Three.js animated background
│  │  ├─ Reveal.tsx          Scroll-triggered reveal wrapper
│  │  └─ Footer.tsx
│  ├─ data/content.ts        All site copy: hero, services, contact, nav
│  ├─ lib/supabase.ts        Supabase client
│  ├─ App.tsx                Page composition
│  └─ main.tsx                Entry point
├─ supabase/migrations/      SQL migration for the booking_requests table
├─ index.html
└─ tailwind.config.js        Color palette, fonts, custom animations
```

## Getting Started

### Prerequisites
- Node.js 18+ and npm
- A [Supabase](https://supabase.com) project (the free tier is enough)

### 1. Install dependencies
```bash
npm install
```

### 2. Configure environment variables
Create a `.env` file in the project root:
```
VITE_SUPABASE_URL=your-supabase-project-url
VITE_SUPABASE_ANON_KEY=your-supabase-anon-key
```
`.env` is already listed in `.gitignore`. If you're picking up this project from an export that already contains a working `.env`, treat those keys as compromised and rotate them in your Supabase dashboard before deploying.

### 3. Set up the database
Run the SQL in `supabase/migrations/20260824122703_create_booking_requests.sql.sql` against your Supabase project (SQL Editor or Supabase CLI). It creates the `booking_requests` table and a Row Level Security policy that allows anonymous visitors to **INSERT only** — nothing can be read, updated, or deleted from the client.

### 4. Run the dev server
```bash
npm run dev
```
Then open http://localhost:5173.

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the Vite dev server |
| `npm run build` | Bundle the app for production |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Run TypeScript in no-emit mode |

## Booking Data Model

`booking_requests`

| Column | Type | Notes |
|---|---|---|
| `id` | uuid | primary key, auto-generated |
| `name`, `email`, `phone`, `service` | text | required |
| `preferred_date` | date | optional |
| `preferred_time`, `message` | text | optional |
| `status` | text | defaults to `pending` |
| `created_at` | timestamptz | defaults to `now()` |

## Editing Site Content

Nearly all copy — headline, service descriptions, operating hours, address, phone, nav links — lives in `src/data/content.ts`. Most updates, including re-purposing this template for a different salon or business, only require editing that one file.

## Notes

- Scaffolded from Bolt's Vite + React + TypeScript template (see `.bolt/`).
- Footer social links (Instagram/Facebook) are placeholders — update the `href`s in `Footer.tsx` with real profile URLs.
- No `LICENSE` file is currently included; add one before open-sourcing.
