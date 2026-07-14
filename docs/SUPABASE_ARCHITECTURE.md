# Haven Estate — Supabase Backend Architecture

> **Status:** Architecture & Planning (no code yet)
> **Last updated:** 2026-07-11

---

## 1. ER Diagram

```mermaid
erDiagram
    %% ── Core Auth ──────────────────────────────────────────────
    auth_users ||--o| profiles : "has one"

    %% ── Profile → Properties ──────────────────────────────────
    profiles ||--o{ properties : "agent lists"

    %% ── Categories ───────────────────────────────────────────
    categories ||--o{ properties : "classifies"

    %% ── Property Images ──────────────────────────────────────
    properties ||--o{ property_images : "has many"

    %% ── Leads / Inquiries ────────────────────────────────────
    profiles ||--o{ leads : "submits"
    properties ||--o{ leads : "receives"
    profiles ||--o{ leads : "assigned agent"

    %% ── Favorites ────────────────────────────────────────────
    profiles ||--o{ favorites : "saves"
    properties ||--o{ favorites : "saved in"

    %% ── Recently Viewed ──────────────────────────────────────
    profiles ||--o{ recently_viewed : "views"
    properties ||--o{ recently_viewed : "viewed"

    %% ── Property Comparison ──────────────────────────────────
    profiles ||--o{ comparison_lists : "owns"
    comparison_lists ||--o{ comparison_items : "contains"
    properties ||--o{ comparison_items : "compared"

    %% ── Table Shapes ─────────────────────────────────────────
    profiles {
        uuid id PK
        uuid auth_user_id FK
        text full_name
        text avatar_url
        text phone
        text bio
        app_role role
        boolean is_verified
        timestamp created_at
        timestamp updated_at
    }

    categories {
        uuid id PK
        text name
        text slug
        text description
        text icon
        int sort_order
        boolean is_active
        timestamp created_at
    }

    properties {
        uuid id PK
        uuid agent_id FK
        uuid category_id FK
        text title
        text slug
        text description
        numeric price
        listing_status status
        property_type type
        text address_line
        text city
        text state
        text zip_code
        text country
        float latitude
        float longitude
        int bedrooms
        int bathrooms
        numeric area_sqft
        int year_built
        jsonb amenities
        boolean is_featured
        timestamp published_at
        timestamp created_at
        timestamp updated_at
    }

    property_images {
        uuid id PK
        uuid property_id FK
        text storage_path
        text alt_text
        int sort_order
        boolean is_cover
        timestamp created_at
    }

    leads {
        uuid id PK
        uuid property_id FK
        uuid user_id FK
        uuid agent_id FK
        text name
        text email
        text phone
        text message
        lead_status status
        lead_source source
        timestamp created_at
        timestamp updated_at
    }

    favorites {
        uuid id PK
        uuid user_id FK
        uuid property_id FK
        timestamp created_at
    }

    recently_viewed {
        uuid id PK
        uuid user_id FK
        uuid property_id FK
        timestamp viewed_at
    }

    comparison_lists {
        uuid id PK
        uuid user_id FK
        text name
        timestamp created_at
        timestamp updated_at
    }

    comparison_items {
        uuid id PK
        uuid list_id FK
        uuid property_id FK
        int sort_order
        timestamp added_at
    }
```

---

## 2. Database Relationships

| Parent Table | Child Table | Relationship | FK Column | On Delete |
|---|---|---|---|---|
| `auth.users` | `profiles` | 1 : 1 | `profiles.auth_user_id` | CASCADE |
| `profiles` | `properties` | 1 : N | `properties.agent_id` | RESTRICT |
| `categories` | `properties` | 1 : N | `properties.category_id` | SET NULL |
| `properties` | `property_images` | 1 : N | `property_images.property_id` | CASCADE |
| `profiles` | `leads` (as user) | 1 : N | `leads.user_id` | SET NULL |
| `profiles` | `leads` (as agent) | 1 : N | `leads.agent_id` | SET NULL |
| `properties` | `leads` | 1 : N | `leads.property_id` | CASCADE |
| `profiles` | `favorites` | 1 : N | `favorites.user_id` | CASCADE |
| `properties` | `favorites` | 1 : N | `favorites.property_id` | CASCADE |
| `profiles` | `recently_viewed` | 1 : N | `recently_viewed.user_id` | CASCADE |
| `properties` | `recently_viewed` | 1 : N | `recently_viewed.property_id` | CASCADE |
| `profiles` | `comparison_lists` | 1 : N | `comparison_lists.user_id` | CASCADE |
| `comparison_lists` | `comparison_items` | 1 : N | `comparison_items.list_id` | CASCADE |
| `properties` | `comparison_items` | 1 : N | `comparison_items.property_id` | CASCADE |

### Unique Constraints

| Table | Columns | Purpose |
|---|---|---|
| `profiles` | `(auth_user_id)` | One profile per auth user |
| `properties` | `(slug)` | URL-friendly unique identifier |
| `categories` | `(slug)` | URL-friendly unique identifier |
| `favorites` | `(user_id, property_id)` | Prevent duplicate favorites |
| `recently_viewed` | `(user_id, property_id)` | Upsert on re-view |
| `comparison_items` | `(list_id, property_id)` | Prevent duplicate comparison entries |

### Key Indexes

| Table | Columns | Type | Purpose |
|---|---|---|---|
| `properties` | `(status, is_featured)` | B-tree | Featured listings query |
| `properties` | `(agent_id)` | B-tree | Agent's listings |
| `properties` | `(category_id)` | B-tree | Category filtering |
| `properties` | `(city, state)` | B-tree | Location search |
| `properties` | `(price)` | B-tree | Price range filtering |
| `properties` | `(latitude, longitude)` | GiST (PostGIS) | Map-based geo search |
| `properties` | `(title, description)` | GIN (tsvector) | Full-text search |
| `leads` | `(agent_id, status)` | B-tree | Agent lead management |
| `recently_viewed` | `(user_id, viewed_at DESC)` | B-tree | Recent history |

---

## 3. Table Definitions

### Custom Enums

```sql
-- User roles
CREATE TYPE public.app_role AS ENUM ('admin', 'agent', 'user');

-- Property listing status
CREATE TYPE public.listing_status AS ENUM ('draft', 'active', 'under_contract', 'sold', 'archived');

-- Property type
CREATE TYPE public.property_type AS ENUM (
  'house', 'apartment', 'condo', 'townhouse', 'villa',
  'land', 'commercial', 'industrial'
);

-- Lead status
CREATE TYPE public.lead_status AS ENUM ('new', 'contacted', 'qualified', 'negotiating', 'closed_won', 'closed_lost');

-- Lead source
CREATE TYPE public.lead_source AS ENUM ('website', 'referral', 'social_media', 'walk_in', 'phone', 'other');
```

### `profiles`

| Column | Type | Nullable | Default | Notes |
|---|---|---|---|---|
| `id` | `uuid` | NO | `gen_random_uuid()` | PK |
| `auth_user_id` | `uuid` | NO | — | FK → `auth.users(id)`, UNIQUE |
| `full_name` | `text` | YES | `NULL` | |
| `avatar_url` | `text` | YES | `NULL` | Storage path |
| `phone` | `text` | YES | `NULL` | |
| `bio` | `text` | YES | `NULL` | Agent bio |
| `role` | `app_role` | NO | `'user'` | |
| `is_verified` | `boolean` | NO | `false` | Agent verification |
| `specialties` | `text[]` | YES | `NULL` | Agent specialties |
| `license_number` | `text` | YES | `NULL` | Agent license |
| `agency_name` | `text` | YES | `NULL` | |
| `created_at` | `timestamptz` | NO | `now()` | |
| `updated_at` | `timestamptz` | NO | `now()` | Auto-updated via trigger |

> **Note:** A database trigger on `auth.users` INSERT automatically creates a corresponding `profiles` row with `role = 'user'`.

### `categories`

| Column | Type | Nullable | Default | Notes |
|---|---|---|---|---|
| `id` | `uuid` | NO | `gen_random_uuid()` | PK |
| `name` | `text` | NO | — | Display name |
| `slug` | `text` | NO | — | URL-safe, UNIQUE |
| `description` | `text` | YES | `NULL` | |
| `icon` | `text` | YES | `NULL` | Lucide icon name |
| `sort_order` | `integer` | NO | `0` | |
| `is_active` | `boolean` | NO | `true` | |
| `created_at` | `timestamptz` | NO | `now()` | |

### `properties`

| Column | Type | Nullable | Default | Notes |
|---|---|---|---|---|
| `id` | `uuid` | NO | `gen_random_uuid()` | PK |
| `agent_id` | `uuid` | NO | — | FK → `profiles(id)` |
| `category_id` | `uuid` | YES | `NULL` | FK → `categories(id)` |
| `title` | `text` | NO | — | |
| `slug` | `text` | NO | — | UNIQUE |
| `description` | `text` | YES | `NULL` | |
| `price` | `numeric(15,2)` | NO | — | |
| `status` | `listing_status` | NO | `'draft'` | |
| `type` | `property_type` | NO | — | |
| `address_line` | `text` | NO | — | |
| `city` | `text` | NO | — | |
| `state` | `text` | NO | — | |
| `zip_code` | `text` | YES | `NULL` | |
| `country` | `text` | NO | `'US'` | |
| `latitude` | `double precision` | YES | `NULL` | |
| `longitude` | `double precision` | YES | `NULL` | |
| `bedrooms` | `integer` | YES | `NULL` | |
| `bathrooms` | `integer` | YES | `NULL` | |
| `area_sqft` | `numeric(10,2)` | YES | `NULL` | |
| `year_built` | `integer` | YES | `NULL` | |
| `amenities` | `jsonb` | YES | `'[]'` | Array of amenity strings |
| `is_featured` | `boolean` | NO | `false` | |
| `published_at` | `timestamptz` | YES | `NULL` | NULL = unpublished |
| `created_at` | `timestamptz` | NO | `now()` | |
| `updated_at` | `timestamptz` | NO | `now()` | |

### `property_images`

| Column | Type | Nullable | Default | Notes |
|---|---|---|---|---|
| `id` | `uuid` | NO | `gen_random_uuid()` | PK |
| `property_id` | `uuid` | NO | — | FK → `properties(id)` CASCADE |
| `storage_path` | `text` | NO | — | Path in `property-images` bucket |
| `alt_text` | `text` | YES | `NULL` | Accessibility |
| `sort_order` | `integer` | NO | `0` | |
| `is_cover` | `boolean` | NO | `false` | |
| `created_at` | `timestamptz` | NO | `now()` | |

### `leads`

| Column | Type | Nullable | Default | Notes |
|---|---|---|---|---|
| `id` | `uuid` | NO | `gen_random_uuid()` | PK |
| `property_id` | `uuid` | YES | `NULL` | FK → `properties(id)` CASCADE |
| `user_id` | `uuid` | YES | `NULL` | FK → `profiles(id)`, logged-in user |
| `agent_id` | `uuid` | YES | `NULL` | FK → `profiles(id)`, assigned agent |
| `name` | `text` | NO | — | Guest or user name |
| `email` | `text` | NO | — | |
| `phone` | `text` | YES | `NULL` | |
| `message` | `text` | YES | `NULL` | |
| `status` | `lead_status` | NO | `'new'` | |
| `source` | `lead_source` | NO | `'website'` | |
| `created_at` | `timestamptz` | NO | `now()` | |
| `updated_at` | `timestamptz` | NO | `now()` | |

### `favorites`

| Column | Type | Nullable | Default | Notes |
|---|---|---|---|---|
| `id` | `uuid` | NO | `gen_random_uuid()` | PK |
| `user_id` | `uuid` | NO | — | FK → `profiles(id)` CASCADE |
| `property_id` | `uuid` | NO | — | FK → `properties(id)` CASCADE |
| `created_at` | `timestamptz` | NO | `now()` | |

> **Constraint:** UNIQUE on `(user_id, property_id)`

### `recently_viewed`

| Column | Type | Nullable | Default | Notes |
|---|---|---|---|---|
| `id` | `uuid` | NO | `gen_random_uuid()` | PK |
| `user_id` | `uuid` | NO | — | FK → `profiles(id)` CASCADE |
| `property_id` | `uuid` | NO | — | FK → `properties(id)` CASCADE |
| `viewed_at` | `timestamptz` | NO | `now()` | Upserted on re-view |

> **Constraint:** UNIQUE on `(user_id, property_id)` — upsert updates `viewed_at`
> **Cleanup:** A scheduled pg_cron job purges entries older than 90 days.

### `comparison_lists`

| Column | Type | Nullable | Default | Notes |
|---|---|---|---|---|
| `id` | `uuid` | NO | `gen_random_uuid()` | PK |
| `user_id` | `uuid` | NO | — | FK → `profiles(id)` CASCADE |
| `name` | `text` | NO | `'My Comparison'` | |
| `created_at` | `timestamptz` | NO | `now()` | |
| `updated_at` | `timestamptz` | NO | `now()` | |

### `comparison_items`

| Column | Type | Nullable | Default | Notes |
|---|---|---|---|---|
| `id` | `uuid` | NO | `gen_random_uuid()` | PK |
| `list_id` | `uuid` | NO | — | FK → `comparison_lists(id)` CASCADE |
| `property_id` | `uuid` | NO | — | FK → `properties(id)` CASCADE |
| `sort_order` | `integer` | NO | `0` | |
| `added_at` | `timestamptz` | NO | `now()` | |

> **Constraint:** UNIQUE on `(list_id, property_id)` — max 5 items per list (enforced via check or app logic).

---

## 4. Storage Bucket Structure

| Bucket | Access | Purpose | Path Pattern |
|---|---|---|---|
| `avatars` | Private (authenticated read) | User/agent profile photos | `{user_id}/{filename}` |
| `property-images` | Public (read), auth (write) | Property listing photos | `{property_id}/{sort_order}_{filename}` |
| `documents` | Private (auth only) | Agent licenses, contracts | `{user_id}/docs/{filename}` |

### Storage Policies

```
avatars:
  SELECT  → authenticated, path starts with auth.uid()
  INSERT  → authenticated, path starts with auth.uid()
  UPDATE  → authenticated, path starts with auth.uid()
  DELETE  → authenticated, path starts with auth.uid()

property-images:
  SELECT  → public (anon + authenticated)
  INSERT  → authenticated, role IN ('agent', 'admin')
  UPDATE  → authenticated, owner or admin
  DELETE  → authenticated, owner or admin

documents:
  SELECT  → authenticated, path starts with auth.uid() OR admin
  INSERT  → authenticated, path starts with auth.uid()
  DELETE  → admin only
```

### File Size & Format Constraints

| Bucket | Max Size | Allowed MIME Types |
|---|---|---|
| `avatars` | 2 MB | `image/jpeg`, `image/png`, `image/webp` |
| `property-images` | 10 MB | `image/jpeg`, `image/png`, `image/webp`, `image/avif` |
| `documents` | 25 MB | `application/pdf`, `image/jpeg`, `image/png` |

---

## 5. Row Level Security (RLS) Strategy

> All tables have `ALTER TABLE ... ENABLE ROW LEVEL SECURITY`.  
> Service-role key bypasses RLS for admin server-side operations.

### Helper Functions

```sql
-- Get the current user's profile ID
CREATE FUNCTION public.current_profile_id()
RETURNS uuid AS $$
  SELECT id FROM public.profiles WHERE auth_user_id = auth.uid()
$$ LANGUAGE sql STABLE SECURITY DEFINER;

-- Get the current user's role
CREATE FUNCTION public.current_user_role()
RETURNS public.app_role AS $$
  SELECT role FROM public.profiles WHERE auth_user_id = auth.uid()
$$ LANGUAGE sql STABLE SECURITY DEFINER;

-- Check if current user is admin
CREATE FUNCTION public.is_admin()
RETURNS boolean AS $$
  SELECT current_user_role() = 'admin'
$$ LANGUAGE sql STABLE SECURITY DEFINER;
```

### Policy Matrix

| Table | Operation | `anon` | `user` | `agent` | `admin` |
|---|---|---|---|---|---|
| **profiles** | SELECT | Public fields only | All own fields | All own fields | All |
| | UPDATE | ✗ | Own profile | Own profile | All |
| | DELETE | ✗ | ✗ | ✗ | ✓ |
| **categories** | SELECT | ✓ (active only) | ✓ (active only) | ✓ (active only) | ✓ (all) |
| | INSERT / UPDATE / DELETE | ✗ | ✗ | ✗ | ✓ |
| **properties** | SELECT | Active + published only | Active + published | Own + active/published | All |
| | INSERT | ✗ | ✗ | ✓ (own) | ✓ |
| | UPDATE | ✗ | ✗ | Own only | All |
| | DELETE | ✗ | ✗ | Own (draft only) | All |
| **property_images** | SELECT | If property is public | If property is public | Own property + public | All |
| | INSERT / UPDATE / DELETE | ✗ | ✗ | Own property | All |
| **leads** | SELECT | ✗ | Own (as user) | Own (as agent) + assigned | All |
| | INSERT | ✓ (contact form) | ✓ | ✓ | ✓ |
| | UPDATE | ✗ | ✗ | Assigned leads | All |
| | DELETE | ✗ | ✗ | ✗ | ✓ |
| **favorites** | SELECT | ✗ | Own | Own | All |
| | INSERT | ✗ | ✓ (own) | ✓ (own) | ✓ |
| | DELETE | ✗ | Own | Own | All |
| **recently_viewed** | SELECT | ✗ | Own | Own | All |
| | INSERT / UPDATE | ✗ | ✓ (own) | ✓ (own) | ✓ |
| | DELETE | ✗ | Own | Own | All |
| **comparison_lists** | SELECT | ✗ | Own | Own | All |
| | INSERT | ✗ | ✓ (own) | ✓ (own) | ✓ |
| | UPDATE / DELETE | ✗ | Own | Own | All |
| **comparison_items** | SELECT | ✗ | Own list | Own list | All |
| | INSERT / DELETE | ✗ | Own list | Own list | All |

### Policy Naming Convention

```
{table}_{operation}_{scope}
```

Examples:
- `properties_select_public` — anon can read active + published
- `properties_insert_agent` — agents can insert own properties
- `favorites_select_own` — authenticated users read own favorites
- `leads_update_assigned_agent` — agents update leads assigned to them

---

## 6. User Roles

### Role Definitions

```mermaid
graph TD
    A["admin"] -->|inherits all| B["agent"]
    B -->|inherits all| C["user"]

    A -.- A1["Full CRUD everywhere"]
    A -.- A2["Manage categories"]
    A -.- A3["Verify agents"]
    A -.- A4["View analytics"]
    A -.- A5["Delete any resource"]

    B -.- B1["Create/edit own properties"]
    B -.- B2["Upload property images"]
    B -.- B3["Manage assigned leads"]
    B -.- B4["View lead pipeline"]

    C -.- C1["Browse properties"]
    C -.- C2["Submit inquiries/leads"]
    C -.- C3["Save favorites"]
    C -.- C4["View history"]
    C -.- C5["Compare properties"]
```

### Role Assignment

| Action | Mechanism |
|---|---|
| New user signup | Trigger auto-creates profile with `role = 'user'` |
| Promote to agent | Admin updates `profiles.role` via dashboard |
| Promote to admin | Service-role key only (manual or seed script) |
| Verify agent | Admin sets `profiles.is_verified = true` |

### Role in the Application

| Layer | How Role is Used |
|---|---|
| **Database (RLS)** | `current_user_role()` function in every policy |
| **Middleware** | Check session + redirect unauthenticated users from protected routes |
| **Server Components** | Fetch profile, conditionally render admin/agent UI |
| **Client Components** | `useAuth` hook exposes `role` for conditional rendering |
| **API Routes** | Validate role before mutating protected resources |

---

## 7. Recommended Folder Structure

### `src/features/` — Feature Modules

```
src/features/
├── auth/
│   ├── components/
│   │   ├── login-form.tsx
│   │   ├── register-form.tsx
│   │   ├── social-auth-buttons.tsx
│   │   └── auth-guard.tsx
│   ├── hooks/
│   │   ├── use-auth.ts
│   │   └── use-session.ts
│   ├── schemas/
│   │   ├── login.schema.ts
│   │   └── register.schema.ts
│   ├── services/
│   │   ├── auth.service.ts         # signIn, signUp, signOut, resetPassword
│   │   └── auth.queries.ts         # TanStack Query keys + queryFn wrappers
│   ├── types/
│   │   └── auth.types.ts
│   └── index.ts
│
├── profiles/
│   ├── components/
│   │   ├── profile-card.tsx
│   │   ├── profile-form.tsx
│   │   └── avatar-upload.tsx
│   ├── hooks/
│   │   └── use-profile.ts
│   ├── schemas/
│   │   └── profile.schema.ts
│   ├── services/
│   │   ├── profile.service.ts      # getProfile, updateProfile
│   │   └── profile.queries.ts
│   ├── types/
│   │   └── profile.types.ts
│   └── index.ts
│
├── properties/
│   ├── components/
│   │   ├── property-card.tsx
│   │   ├── property-grid.tsx
│   │   ├── property-gallery.tsx
│   │   ├── property-details.tsx
│   │   ├── property-map.tsx
│   │   ├── property-form.tsx         # Agent create/edit
│   │   └── similar-properties.tsx
│   ├── hooks/
│   │   ├── use-properties.ts
│   │   └── use-property.ts
│   ├── schemas/
│   │   ├── property.schema.ts
│   │   └── property-filter.schema.ts
│   ├── services/
│   │   ├── property.service.ts      # CRUD + search
│   │   └── property.queries.ts
│   ├── types/
│   │   └── property.types.ts
│   └── index.ts
│
├── categories/
│   ├── components/
│   │   ├── category-list.tsx
│   │   ├── category-badge.tsx
│   │   └── category-form.tsx         # Admin only
│   ├── hooks/
│   │   └── use-categories.ts
│   ├── services/
│   │   ├── category.service.ts
│   │   └── category.queries.ts
│   ├── types/
│   │   └── category.types.ts
│   └── index.ts
│
├── property-images/
│   ├── components/
│   │   ├── image-uploader.tsx
│   │   ├── image-gallery.tsx
│   │   └── image-sort.tsx
│   ├── hooks/
│   │   └── use-property-images.ts
│   ├── services/
│   │   ├── image.service.ts         # upload, delete, reorder
│   │   └── image.queries.ts
│   ├── types/
│   │   └── image.types.ts
│   └── index.ts
│
├── leads/
│   ├── components/
│   │   ├── inquiry-form.tsx          # Public-facing contact form
│   │   ├── lead-card.tsx
│   │   ├── lead-list.tsx
│   │   ├── lead-pipeline.tsx         # Agent Kanban view
│   │   └── lead-detail.tsx
│   ├── hooks/
│   │   └── use-leads.ts
│   ├── schemas/
│   │   ├── inquiry.schema.ts
│   │   └── lead.schema.ts
│   ├── services/
│   │   ├── lead.service.ts
│   │   └── lead.queries.ts
│   ├── types/
│   │   └── lead.types.ts
│   └── index.ts
│
├── favorites/
│   ├── components/
│   │   ├── favorite-button.tsx
│   │   ├── favorites-list.tsx
│   │   └── empty-favorites.tsx
│   ├── hooks/
│   │   └── use-favorites.ts
│   ├── services/
│   │   ├── favorite.service.ts      # toggle, list
│   │   └── favorite.queries.ts
│   ├── types/
│   │   └── favorite.types.ts
│   └── index.ts
│
├── recently-viewed/
│   ├── components/
│   │   ├── recently-viewed-list.tsx
│   │   └── recently-viewed-card.tsx
│   ├── hooks/
│   │   └── use-recently-viewed.ts
│   ├── services/
│   │   ├── recently-viewed.service.ts  # upsert, list
│   │   └── recently-viewed.queries.ts
│   ├── types/
│   │   └── recently-viewed.types.ts
│   └── index.ts
│
├── comparison/
│   ├── components/
│   │   ├── comparison-table.tsx       # Side-by-side comparison
│   │   ├── add-to-compare.tsx         # Floating action button
│   │   ├── comparison-bar.tsx         # Bottom compare bar
│   │   └── comparison-list-manager.tsx
│   ├── hooks/
│   │   └── use-comparison.ts
│   ├── services/
│   │   ├── comparison.service.ts
│   │   └── comparison.queries.ts
│   ├── types/
│   │   └── comparison.types.ts
│   └── index.ts
│
├── search/                           # (existing — unchanged)
├── agents/                           # (existing — renamed to use profiles internally)
├── home/                             # (existing — unchanged)
└── dashboard/                        # (existing — unchanged)
```

### `src/lib/supabase/` — Infrastructure Layer

```
src/lib/supabase/
├── client.ts                   # Browser client (existing)
├── server.ts                   # Server client with cookies (existing)
├── middleware.ts                # Session refresh (existing)
├── admin.ts                    # Service-role client for admin operations
├── storage.ts                  # Storage helper: upload, getPublicUrl, delete
├── queries/
│   ├── properties.ts           # Raw Supabase query builders (shared)
│   └── profiles.ts             # Raw Supabase query builders (shared)
├── realtime.ts                 # Realtime subscription helpers (future)
└── types.ts                    # Re-export generated Database type
```

> **Why `lib/supabase/queries/`?** Complex queries used by multiple features (e.g., property search with geo + filters) live here. Feature-level `services/` call into these shared query builders.

### Other Recommended Additions

```
src/
├── lib/
│   ├── supabase/               # As above
│   └── validations/
│       ├── common.ts           # Shared Zod helpers (e.g., uuidSchema, paginationSchema)
│       └── index.ts
├── types/
│   ├── database.ts             # Supabase CLI generated types (will be populated)
│   ├── index.ts                # Shared types + re-exports
│   └── enums.ts                # TypeScript mirrors of DB enums
├── stores/
│   ├── search-store.ts         # (existing)
│   ├── ui-store.ts             # (existing)
│   └── comparison-store.ts     # Client-side comparison state (before auth)
```

---

## Appendix A: Database Triggers & Functions

| Trigger | Table | Event | Action |
|---|---|---|---|
| `on_auth_user_created` | `auth.users` | AFTER INSERT | Creates `profiles` row with `role = 'user'` |
| `set_updated_at` | `profiles`, `properties`, `leads`, `comparison_lists` | BEFORE UPDATE | Sets `updated_at = now()` |
| `enforce_max_comparison_items` | `comparison_items` | BEFORE INSERT | Raises exception if list already has 5 items |

## Appendix B: Database Views (Convenience)

| View | Purpose |
|---|---|
| `v_public_properties` | Properties with `status = 'active'` and `published_at IS NOT NULL`, joined with cover image + agent name |
| `v_agent_profiles` | Profiles where `role = 'agent'` with listing count |
| `v_lead_summary` | Leads joined with property title + user name, for agent dashboard |

## Appendix C: Supabase Edge Functions (Future)

| Function | Trigger | Purpose |
|---|---|---|
| `send-lead-notification` | DB webhook on `leads` INSERT | Email agent when new lead arrives |
| `generate-property-slug` | DB webhook on `properties` INSERT | Auto-generate unique slug from title |
| `cleanup-recently-viewed` | pg_cron (weekly) | Purge entries older than 90 days |
