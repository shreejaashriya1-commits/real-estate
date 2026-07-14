# Haven Estate

A production-grade luxury real estate platform built with Next.js 15, TypeScript, Tailwind CSS, and Supabase.

## Tech Stack

| Category | Technology |
|----------|------------|
| Framework | Next.js 15 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| UI Components | shadcn/ui |
| Database & Auth | Supabase |
| Forms | React Hook Form + Zod |
| Animations | GSAP |
| Client State | Zustand |
| Server State | TanStack Query |
| Maps | Leaflet + React Leaflet |

## Getting Started

```bash
# Install dependencies
npm install

# Copy environment variables
cp .env.example .env.local

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project Structure

See [docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md) for full architecture documentation.

```
src/
├── app/           # Next.js App Router (routes & layouts)
├── components/    # Shared UI components
├── config/        # Site config, routes, navigation, theme
├── constants/     # App-wide constants
├── features/      # Feature-based modules
├── hooks/         # Shared React hooks
├── lib/           # Infrastructure (Supabase, API, env)
├── providers/     # React context providers
├── stores/        # Zustand stores
└── types/         # Shared TypeScript types
```

## Documentation

- [Architecture](./docs/ARCHITECTURE.md)
- [Feature Planning](./docs/FEATURES.md)
- [Route Structure](./docs/ROUTES.md)

## Adding shadcn Components

```bash
npx shadcn@latest add card input label form select dialog
```

## License

Private — All rights reserved.
