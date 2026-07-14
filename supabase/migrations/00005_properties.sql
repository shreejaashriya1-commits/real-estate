-- ============================================================================
-- Migration 005: Properties Table
-- Haven Estate — Supabase Backend
-- ============================================================================

CREATE TABLE public.properties (
  id            uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  agent_id      uuid NOT NULL REFERENCES public.profiles(id) ON DELETE RESTRICT,
  category_id   uuid REFERENCES public.categories(id) ON DELETE SET NULL,

  -- Core fields
  title         text NOT NULL,
  slug          text NOT NULL UNIQUE,
  description   text,
  price         numeric(15,2) NOT NULL CHECK (price >= 0),
  status        public.listing_status NOT NULL DEFAULT 'draft',
  type          public.property_type NOT NULL,

  -- Location
  address_line  text NOT NULL,
  city          text NOT NULL,
  state         text NOT NULL,
  zip_code      text,
  country       text NOT NULL DEFAULT 'US',
  latitude      double precision,
  longitude     double precision,

  -- Specs
  bedrooms      integer CHECK (bedrooms >= 0),
  bathrooms     integer CHECK (bathrooms >= 0),
  area_sqft     numeric(10,2) CHECK (area_sqft >= 0),
  year_built    integer CHECK (year_built >= 1800 AND year_built <= 2100),

  -- Metadata
  amenities     jsonb DEFAULT '[]'::jsonb,
  is_featured   boolean NOT NULL DEFAULT false,
  published_at  timestamptz,                    -- NULL = unpublished

  -- Soft delete
  deleted_at    timestamptz,

  -- Timestamps
  created_at    timestamptz NOT NULL DEFAULT now(),
  updated_at    timestamptz NOT NULL DEFAULT now()
);

-- ── Indexes ─────────────────────────────────────────────────────────────────
CREATE INDEX idx_properties_agent_id      ON public.properties(agent_id);
CREATE INDEX idx_properties_category_id   ON public.properties(category_id);
CREATE INDEX idx_properties_status_feat   ON public.properties(status, is_featured) WHERE deleted_at IS NULL;
CREATE INDEX idx_properties_location      ON public.properties(city, state) WHERE deleted_at IS NULL;
CREATE INDEX idx_properties_price         ON public.properties(price) WHERE deleted_at IS NULL;
CREATE INDEX idx_properties_deleted_at    ON public.properties(deleted_at) WHERE deleted_at IS NULL;

-- Full-text search index using generated tsvector
ALTER TABLE public.properties
  ADD COLUMN search_vector tsvector
  GENERATED ALWAYS AS (
    setweight(to_tsvector('english', COALESCE(title, '')), 'A') ||
    setweight(to_tsvector('english', COALESCE(description, '')), 'B') ||
    setweight(to_tsvector('english', COALESCE(city, '')), 'C') ||
    setweight(to_tsvector('english', COALESCE(state, '')), 'C') ||
    setweight(to_tsvector('english', COALESCE(address_line, '')), 'D')
  ) STORED;

CREATE INDEX idx_properties_search ON public.properties USING GIN(search_vector);

-- Auto-update updated_at
CREATE TRIGGER set_properties_updated_at
  BEFORE UPDATE ON public.properties
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_updated_at();

COMMENT ON TABLE public.properties IS 'Property listings managed by agents.';
COMMENT ON COLUMN public.properties.slug IS 'URL-friendly unique identifier.';
COMMENT ON COLUMN public.properties.published_at IS 'NULL means the listing is unpublished/draft.';
COMMENT ON COLUMN public.properties.amenities IS 'JSON array of amenity strings, e.g. ["pool","gym"].';
COMMENT ON COLUMN public.properties.search_vector IS 'Auto-generated tsvector for full-text search.';
COMMENT ON COLUMN public.properties.deleted_at IS 'Soft delete timestamp. NULL = active.';
