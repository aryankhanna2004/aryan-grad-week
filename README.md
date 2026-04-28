# Grad Week '26

An interactive, animated itinerary site for graduation week (May 9–15, 2026). Built with React, TypeScript, Vite, Tailwind CSS, and Framer Motion. Features a branching "stay vs. roadtrip" path, day-by-day blocks, a countdown, and a tracing road animation.

## Tech Stack

- **React 19** + **TypeScript**
- **Vite** for dev/build
- **Tailwind CSS** + shadcn-style design tokens
- **Framer Motion** for animations
- **lucide-react** for icons
- **Cloudflare Pages** (via Wrangler) for deployment

## Getting Started

```bash
npm install
npm run dev
```

Open http://localhost:5173 in your browser.

## Scripts

- `npm run dev` — start the Vite dev server
- `npm run build` — type-check and build for production
- `npm run lint` — run ESLint
- `npm run preview` — preview the production build locally
- `npm run deploy` — build and deploy to Cloudflare Pages

## Project Structure

```
src/
  App.tsx           # Root component, branching logic
  data.ts           # Itinerary data (days, events, branches)
  components/       # Hero, Countdown, DayBlock, Fork, TracingRoad, UI primitives
  lib/              # Utilities
public/             # Static assets (icons, images)
```

## Deployment

This project is configured for Cloudflare Pages:

```bash
npm run deploy
```

Requires `wrangler` to be authenticated (`npx wrangler login`).

## License

[MIT](./LICENSE) © Aryan Khanna
