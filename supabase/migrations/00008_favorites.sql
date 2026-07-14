-- ============================================================================
-- Migration 008: Favorites Table
-- Haven Estate — Supabase Backend
-- ============================================================================

CREATE TABLE public.favorites (
  id            uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id       uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  property_id   uuid NOT NULL REFERENCES public.properties(id) ON DELETE CASCADE,

  -- Timestamps
  created_at    timestamptz NOT NULL DEFAULT now(),

  -- Prevent duplicate favorites
  UNIQUE (user_id, property_id)
);

-- Indexes
CREATE INDEX idx_favorites_user     ON public.favorites(user_id);
CREATE INDEX idx_favorites_property ON public.favorites(property_id);

COMMENT ON TABLE public.favorites IS 'User-saved favorite properties. Unique per user+property pair.';
