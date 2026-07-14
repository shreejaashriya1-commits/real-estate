-- ============================================================================
-- Migration 010: Comparison Tables
-- Haven Estate — Supabase Backend
-- ============================================================================

-- ── Comparison Lists ────────────────────────────────────────────────────────
CREATE TABLE public.comparison_lists (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id     uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  name        text NOT NULL DEFAULT 'My Comparison',

  -- Soft delete
  deleted_at  timestamptz,

  -- Timestamps
  created_at  timestamptz NOT NULL DEFAULT now(),
  updated_at  timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX idx_comparison_lists_user ON public.comparison_lists(user_id) WHERE deleted_at IS NULL;

-- Auto-update updated_at
CREATE TRIGGER set_comparison_lists_updated_at
  BEFORE UPDATE ON public.comparison_lists
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_updated_at();

-- ── Comparison Items ────────────────────────────────────────────────────────
CREATE TABLE public.comparison_items (
  id            uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  list_id       uuid NOT NULL REFERENCES public.comparison_lists(id) ON DELETE CASCADE,
  property_id   uuid NOT NULL REFERENCES public.properties(id) ON DELETE CASCADE,
  sort_order    integer NOT NULL DEFAULT 0,

  -- Timestamps
  added_at      timestamptz NOT NULL DEFAULT now(),

  -- Prevent duplicate properties in same list
  UNIQUE (list_id, property_id)
);

CREATE INDEX idx_comparison_items_list ON public.comparison_items(list_id, sort_order);

-- Enforce max 5 items per comparison list
CREATE TRIGGER check_max_comparison_items
  BEFORE INSERT ON public.comparison_items
  FOR EACH ROW
  EXECUTE FUNCTION public.enforce_max_comparison_items();

COMMENT ON TABLE public.comparison_lists IS 'Named comparison lists owned by a user.';
COMMENT ON TABLE public.comparison_items IS 'Properties within a comparison list. Max 5 per list.';
