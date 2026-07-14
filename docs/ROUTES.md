# Haven Estate — Route Structure

## Route Groups

Next.js route groups `(name)` organize layouts without affecting the URL path.

### `(marketing)` — Public Pages
Layout: Header + Main + Footer

| Route | File | SEO | Description |
|-------|------|-----|-------------|
| `/` | `(marketing)/page.tsx` | index | Landing page |
| `/properties` | `(marketing)/properties/page.tsx` | index | Property listings |
| `/properties/[slug]` | `(marketing)/properties/[slug]/page.tsx` | index | Property detail |
| `/agents` | `(marketing)/agents/page.tsx` | index | Agent directory |
| `/agents/[slug]` | `(marketing)/agents/[slug]/page.tsx` | index | Agent profile |
| `/search` | `(marketing)/search/page.tsx` | index | Advanced search |
| `/about` | `(marketing)/about/page.tsx` | index | About page |
| `/contact` | `(marketing)/contact/page.tsx` | index | Contact page |

### `(auth)` — Authentication
Layout: Centered card on brand background

| Route | File | SEO | Description |
|-------|------|-----|-------------|
| `/login` | `(auth)/login/page.tsx` | noindex | Sign in |
| `/register` | `(auth)/register/page.tsx` | noindex | Create account |

### `(dashboard)` — Protected User Area
Layout: Sidebar + Main content

| Route | File | SEO | Description |
|-------|------|-----|-------------|
| `/dashboard` | `(dashboard)/dashboard/page.tsx` | noindex | User overview |
| `/favorites` | `(dashboard)/favorites/page.tsx` | noindex | Saved properties |
| `/inquiries` | `(dashboard)/inquiries/page.tsx` | noindex | Inquiry history |
| `/settings` | `(dashboard)/settings/page.tsx` | noindex | Account settings |

### API Routes

| Route | File | Method | Description |
|-------|------|--------|-------------|
| `/api/health` | `api/health/route.ts` | GET | Health check |

### Metadata Routes

| Route | File | Description |
|-------|------|-------------|
| `/sitemap.xml` | `sitemap.ts` | XML sitemap |
| `/robots.txt` | `robots.ts` | Crawler directives |

## Route Map

```
/                          → Home (marketing)
├── /properties            → Listings
│   └── /[slug]            → Property detail
├── /agents                → Agent directory
│   └── /[slug]            → Agent profile
├── /search                → Search
├── /about                 → About
├── /contact               → Contact
├── /login                 → Sign in (auth)
├── /register              → Sign up (auth)
├── /dashboard             → User dashboard
├── /favorites             → Saved properties
├── /inquiries             → Inquiries
├── /settings              → Account settings
└── /api/health            → Health check
```

## Route Constants

All routes are centralized in `src/config/routes.ts`:

```typescript
import { routes } from "@/config/routes";

routes.home              // "/"
routes.properties        // "/properties"
routes.propertyDetail("villa-aurora")  // "/properties/villa-aurora"
routes.agents            // "/agents"
routes.agentDetail("jane-doe")         // "/agents/jane-doe"
routes.search            // "/search"
routes.login             // "/login"
routes.dashboard         // "/dashboard"
```

## Middleware

`src/middleware.ts` runs on all routes except static assets and refreshes the Supabase auth session. Protected route redirects will be added when auth business logic is implemented.

## Future Routes (planned)

| Route | Purpose |
|-------|---------|
| `/properties/[slug]/gallery` | Full-screen gallery |
| `/neighborhoods/[slug]` | Area guides |
| `/blog` | Editorial content |
| `/blog/[slug]` | Blog post |
| `/api/webhooks/supabase` | Database webhooks |
