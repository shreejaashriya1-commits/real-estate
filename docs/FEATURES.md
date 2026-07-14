# Haven Estate — Feature Modules

Each feature is self-contained and follows a consistent internal structure.

## Module Structure

```
features/<feature>/
├── components/     # Feature-specific UI
├── hooks/          # Feature-specific React hooks
├── schemas/        # Zod validation schemas
├── services/       # Data access & API calls
├── types/          # Feature-specific TypeScript types
└── index.ts        # Public API barrel export
```

## Planned Features

### 1. `home`
**Purpose:** Landing page hero, featured properties, brand storytelling.

| Component | Description |
|-----------|-------------|
| `HeroSection` | GSAP-animated hero with CTA |
| `FeaturedProperties` | Curated property carousel |
| `BrandStory` | Editorial content block |
| `NewsletterCTA` | Email capture |

**Data:** Featured properties from Supabase, static CMS content.

---

### 2. `properties`
**Purpose:** Property discovery, detail views, and media galleries.

| Component | Description |
|-----------|-------------|
| `PropertyCard` | Listing card with image, price, location |
| `PropertyGrid` | Responsive grid layout |
| `PropertyGallery` | Image carousel / lightbox |
| `PropertyDetails` | Specs, amenities, description |
| `PropertyMap` | Leaflet map with property pin |
| `SimilarProperties` | Related listings |

**Schemas:** `propertySchema`, `propertyFilterSchema`

**Services:** `getProperties`, `getPropertyBySlug`, `searchProperties`

---

### 3. `search`
**Purpose:** Advanced filtering and map-based search.

| Component | Description |
|-----------|-------------|
| `SearchBar` | Keyword + location input |
| `FilterPanel` | Price, beds, type filters |
| `SearchResults` | Results list with sort |
| `MapSearchView` | Split map + list layout |

**State:** Zustand `search-store` (persisted filters)

**Hooks:** `usePropertySearch`, `useSearchParams`

---

### 4. `agents`
**Purpose:** Agent profiles and contact.

| Component | Description |
|-----------|-------------|
| `AgentCard` | Photo, name, specialty |
| `AgentGrid` | Directory layout |
| `AgentProfile` | Full bio, listings, contact |
| `AgentContactForm` | Inquiry form |

**Services:** `getAgents`, `getAgentBySlug`

---

### 5. `auth`
**Purpose:** User authentication via Supabase Auth.

| Component | Description |
|-----------|-------------|
| `LoginForm` | Email/password sign-in |
| `RegisterForm` | Account creation |
| `AuthGuard` | Protected route wrapper |
| `SocialAuthButtons` | OAuth providers (future) |

**Schemas:** `loginSchema`, `registerSchema`

**Hooks:** `useAuth`, `useSession`

---

### 6. `favorites`
**Purpose:** Save and manage favorite properties.

| Component | Description |
|-----------|-------------|
| `FavoriteButton` | Toggle save state |
| `FavoritesList` | Saved properties grid |
| `EmptyFavorites` | Empty state UI |

**Services:** `getFavorites`, `toggleFavorite`

**Hooks:** `useFavorites` (TanStack Query)

---

### 7. `inquiries`
**Purpose:** Property inquiry and contact management.

| Component | Description |
|-----------|-------------|
| `InquiryForm` | React Hook Form + Zod |
| `InquiryList` | User inquiry history |
| `InquiryCard` | Single inquiry summary |

**Schemas:** `inquirySchema`, `contactSchema`

**Services:** `submitInquiry`, `getInquiries`

---

### 8. `dashboard`
**Purpose:** Authenticated user hub.

| Component | Description |
|-----------|-------------|
| `DashboardOverview` | Stats and recent activity |
| `RecentInquiries` | Latest messages |
| `SavedPropertiesPreview` | Quick favorites access |
| `ProfileSettings` | Account preferences |

---

## Cross-Cutting Concerns

| Concern | Location |
|---------|----------|
| Server state | TanStack Query (`lib/api/query-client.ts`) |
| Client UI state | Zustand (`stores/`) |
| Animations | GSAP (feature-level, `useGSAP` hook) |
| Forms | React Hook Form + Zod (`features/*/schemas/`) |
| Maps | Leaflet via `components/maps/` |
| SEO | `generateMetadata`, `JsonLd`, `sitemap.ts` |
| A11y | Semantic HTML, ARIA, skip links, focus rings |

## Implementation Order

1. **Foundation** — Auth, Supabase schema, base UI components
2. **Properties** — Core listing CRUD and detail pages
3. **Search** — Filters, map search, results
4. **Agents** — Directory and profiles
5. **Favorites & Inquiries** — User engagement features
6. **Dashboard** — User hub
7. **Home** — GSAP animations, featured content polish
