# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

> **Read the AGENTS.md note above first.** Next.js here is **16.2.2** with React **19.2.4** — newer than training data. Before writing Next.js / React code, consult the bundled docs in `node_modules/next/dist/docs/` (App Router lives under `01-app/`) and heed deprecation notices rather than relying on memory.

## Commands

```bash
npm run dev      # start dev server at http://localhost:3000
npm run build    # production build
npm run start    # serve the production build
npm run lint     # eslint (flat config, next/core-web-vitals + next/typescript)
```

There is **no test framework** configured. There is no typecheck script — rely on `next build` / editor TS, since `tsconfig.json` has `noEmit` + `strict`.

## What this is

Single-page marketing site for **OneLight Interactive** (a VR/game studio) plus a couple of standalone pages. It is a content/animation site, not a data app — most "logic" is presentation and animation.

## Architecture

**App Router** under `app/`:
- `app/page.tsx` — the home page. It does nothing but stack the section components from `components/` in order (Navbar → Hero → About → Services → Games → LocationHours → ForumPlaceholder → Contact → Footer).
- `app/cleaning-simulator/page.tsx` — game landing page (trailer iframe + `GameCarousel`).
- `app/privacy-policy/page.tsx` — static legal page.
- `app/api/contact/route.ts` — the only server-side code (see Forms below).
- `app/layout.tsx` — loads fonts, sets `metadata`, wraps everything.

`components/` holds every section/UI component (flat, no subfolders). Almost all are `"use client"` and lean heavily on **framer-motion** (`whileInView` scroll reveals, `AnimatePresence` form state transitions). `lib/firebase.ts` is the only non-component module.

Import alias: `@/*` → project root (e.g. `@/components/Hero`). Some files use relative imports (`../lib/firebase`) instead — both work.

### The pointer-events / particle layering pattern (important)

The home page and `cleaning-simulator` page render a **fixed full-screen PixiJS `ParticleField`** behind the content (`z-0`), with content in a `z-20` layer. To let the particle canvas receive mouse drags *while* keeping the UI clickable, the content tree is marked `pointer-events-none` and each interactive section is wrapped in `pointer-events-auto`. **Preserve this wrapping when adding sections** — dropping it either kills clicks or kills the particle interaction.

`ParticleField` (`components/ParticleField.tsx`):
- Returns `null` on screens ≤768px (disabled on mobile).
- Runs ~15,000 PixiJS `Graphics` particles on a global `window` mouse listener; click-drag pulls particles into a swirl, release triggers an explode. It decides what *not* to grab by checking `closest("button"|"a"|"input"|... |.interactive|[class*="backdrop-blur"])`. **If you add a custom interactive element that isn't a standard tag, give it the `.interactive` class** so the particle field ignores clicks on it (see `GameCarousel`).

### Forms — two different backends

- **Contact form** (`components/Contact.tsx`) → `POST /api/contact` → **nodemailer over SMTP**. The route reads env vars `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `CONTACT_TO_EMAIL` (set in `.env.local`, which is gitignored and holds live credentials — do not commit values). Validation runs both client-side (regex) and server-side (required fields).
- **Newsletter** (`components/ForumPlaceholder.tsx`) → writes directly to **Firestore** via `addDoc(collection(db, "newsletter_subscribers"), …)`. No server route. `lib/firebase.ts` initializes the client SDK with an inline config (Firebase web API keys are public by design; access is gated by Firestore security rules, not secrecy).

`@emailjs/browser` is a dependency but currently unused — contact goes through the nodemailer route, not EmailJS.

## Styling / design system

- **Tailwind CSS v4** via `@tailwindcss/postcss`. There is **no `tailwind.config.js`** — config is the single `@import "tailwindcss"` in `app/globals.css`. Add global CSS / custom utilities there.
- Fonts via `next/font/google` in `layout.tsx`: **Cinzel** → `--font-display` (headings + `.brand-font`), **Inter** → `--font-body`. Use the `.brand-font` class (or an `h1`–`h4`) for the serif display look; body text inherits Inter.
- Visual language: near-black `bg-slate-950` (`#020617`), **cyan (`cyan-400`/`cyan-300`) accents**, glassmorphism (`border-white/10 bg-white/5 backdrop-blur-sm`), uppercase wide `tracking-[0.…em]` labels. Match this when adding sections.
- `globals.css` sets `user-select: none` globally and smooth scroll. Nav links are in-page anchors (`/#about`, etc.).

## Assets

Images live in `public/images/` (e.g. `logo.png`, `Gamer.png`). Game screenshots are numbered `public/images/gamepics/1.png … N.png` and are referenced by **count**, not by manifest — `GameCarousel` builds `Array.from({length: 12}, …)` and the gallery uses `length: 13`. If you add/remove screenshots, update those counts (and note they currently disagree).
