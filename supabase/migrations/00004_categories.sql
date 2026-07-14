-- ============================================================================
-- Migration 004: Categories Table
-- Haven Estate — Supabase Backend
-- ============================================================================

CREATE TABLE public.categories (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name        text NOT NULL,
  slug        text NOT NULL UNIQUE,
  description text,
  icon        text,                        -- Lucide icon name
  sort_order  integer NOT NULL DEFAULT 0,
  is_active   boolean NOT NULL DEFAULT true,

  -- Soft delete
  deleted_at  timestamptz,

  -- Timestamps
  created_at  timestamptz NOT NULL DEFAULT now()
);

-- Indexes
CREATE INDEX idx_categories_active ON public.categories(is_active, sort_order);
CREATE INDEX idx_categories_deleted_at ON public.categories(deleted_at) WHERE deleted_at IS NULL;

COMMENT ON TABLE public.categories IS 'Property categories (e.g., Residential, Commercial). Admin-managed.';
COMMENT ON COLUMN public.categories.slug IS 'URL-friendly unique identifier.';
COMMENT ON COLUMN public.categories.icon IS 'Lucide icon name for UI rendering.';
