# Haven Estate — Architecture

## Overview

Haven Estate is a luxury real estate platform built with **Next.js 15 App Router**, following **clean architecture** principles with a **feature-based folder structure**.

```
┌─────────────────────────────────────────────────────────────┐
│                        Presentation                         │
│  app/ (routes)  →  components/  →  features/*/components/   │
├─────────────────────────────────────────────────────────────┤
│                      Application Layer                      │
│  features/*/hooks/  →  providers/  →  stores/               │
├─────────────────────────────────────────────────────────────┤
│                        Domain Layer                         │
│  features/*/types/  →  features/*/schemas/  →  types/      │
├─────────────────────────────────────────────────────────────┤
│                     Infrastructure Layer                    │
│  lib/supabase/  →  lib/api/  →  lib/env.ts                  │
└─────────────────────────────────────────────────────────────┘
```

## Layer Responsibilities

### Presentation (`app/`, `components/`)
- Route definitions and layouts (App Router)
- Shared UI primitives (`components/ui/` — shadcn)
- Layout shells (header, footer, sidebar)
- SEO components (`components/seo/`)

### Application (`features/`, `providers/`, `stores/`, `hooks/`)
- Feature-specific UI and orchestration
- React Query for server state
- Zustand for client UI state
- Provider composition at app root

### Domain (`features/*/types/`, `features/*/schemas/`, `types/`)
- TypeScript interfaces and Zod schemas
- Business rules expressed as validation
- Shared entity types

### Infrastructure (`lib/`)
- Supabase client factories (browser, server, middleware)
- TanStack Query client configuration
- Environment variable validation
- Utility functions

## Data Flow

```
User Action
    ↓
React Component (feature)
    ↓
Custom Hook (useQuery / useMutation / Zustand)
    ↓
Service Layer (features/*/services/)
    ↓
Supabase Client (lib/supabase/)
    ↓
PostgreSQL (Supabase)
```

## Key Architectural Decisions

| Decision | Rationale |
|----------|-----------|
| Feature-based modules | Co-location of related code; scalable team ownership |
| App Router route groups | Separate layouts for marketing, auth, dashboard |
| Supabase for backend | Auth, database, storage in one platform |
| TanStack Query | Server state caching, deduplication, SSR hydration |
| Zustand over Context | Lightweight client state (UI, search filters) |
| Zod at boundaries | Runtime validation for forms and env vars |
| GSAP per-feature | Animation scoped to components that need it |
| Leaflet (client-only) | Dynamic import to avoid SSR issues |

## Security Model

- **Public routes:** Marketing pages, property listings, agent profiles
- **Auth routes:** Login, register (noindex)
- **Protected routes:** Dashboard, favorites, inquiries, settings
- **Middleware:** Supabase session refresh on every request
- **RLS:** Row Level Security policies in Supabase (to be configured)

## SEO Strategy

- `generateMetadata` on every page
- Dynamic metadata for `[slug]` routes
- `sitemap.ts` and `robots.ts`
- JSON-LD structured data via `JsonLd` component
- Semantic HTML with proper heading hierarchy
- Open Graph and Twitter card metadata in root layout

## Accessibility

- Skip-to-content link in root layout
- ARIA labels on navigation and interactive elements
- Focus-visible ring styles in globals.css
- Semantic landmarks (`header`, `main`, `footer`, `nav`, `aside`)
- `prefers-reduced-motion` support (to be added with GSAP)
- Color contrast aligned with WCAG AA via brand palette

## Folder Structure

```
haven-estate/
├── docs/                          # Architecture & planning docs
├── public/                        # Static assets
├── src/
│   ├── app/
│   │   ├── (auth)/                # Auth route group
│   │   ├── (dashboard)/           # Protected dashboard group
│   │   ├── (marketing)/           # Public marketing group
│   │   ├── api/                   # API routes
│   │   ├── globals.css            # Tailwind v4 theme
│   │   ├── layout.tsx             # Root layout
│   │   ├── loading.tsx
│   │   ├── error.tsx
│   │   ├── not-found.tsx
│   │   ├── robots.ts
│   │   └── sitemap.ts
│   ├── components/
│   │   ├── ui/                    # shadcn/ui primitives
│   │   ├── layout/                # Header, footer, nav
│   │   ├── forms/                 # Shared form components
│   │   ├── maps/                  # Leaflet wrappers
│   │   └── seo/                   # JSON-LD, meta helpers
│   ├── config/
│   │   ├── navigation.ts
│   │   ├── routes.ts
│   │   ├── site.ts
│   │   └── theme.ts
│   ├── constants/
│   ├── features/
│   │   ├── auth/
│   │   ├── agents/
│   │   ├── dashboard/
│   │   ├── favorites/
│   │   ├── home/
│   │   ├── inquiries/
│   │   ├── properties/
│   │   └── search/
│   ├── hooks/
│   ├── lib/
│   │   ├── api/
│   │   ├── supabase/
│   │   ├── validations/
│   │   └── env.ts
│   ├── providers/
│   ├── stores/
│   ├── types/
│   └── middleware.ts
├── .env.example
├── components.json                # shadcn/ui config
├── next.config.ts
├── package.json
├── postcss.config.mjs
└── tsconfig.json
```
