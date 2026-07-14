-- ============================================================================
-- Migration 009: Recently Viewed Table
-- Haven Estate — Supabase Backend
-- ============================================================================

CREATE TABLE public.recently_viewed (
  id            uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id       uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  property_id   uuid NOT NULL REFERENCES public.properties(id) ON DELETE CASCADE,

  -- Timestamps
  viewed_at     timestamptz NOT NULL DEFAULT now(),

  -- Upsert on re-view (updates viewed_at)
  UNIQUE (user_id, property_id)
);

-- Index for fetching recent history ordered by viewed_at
CREATE INDEX idx_recently_viewed_user_time ON public.recently_viewed(user_id, viewed_at DESC);

COMMENT ON TABLE public.recently_viewed IS 'Tracks which properties a user has recently viewed. Upserted on re-visit.';
COMMENT ON COLUMN public.recently_viewed.viewed_at IS 'Last viewed timestamp. Updated on each re-view via UPSERT.';
