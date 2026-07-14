-- ============================================================================
-- Migration 012: RLS Helper Functions
-- Haven Estate — Supabase Backend
-- ============================================================================

-- ── Get current user's profile ID ───────────────────────────────────────────
CREATE OR REPLACE FUNCTION public.current_profile_id()
RETURNS uuid AS $$
  SELECT id FROM public.profiles
  WHERE auth_user_id = auth.uid()
    AND deleted_at IS NULL;
$$ LANGUAGE sql STABLE SECURITY DEFINER;

COMMENT ON FUNCTION public.current_profile_id() IS 'Returns the profile.id for the currently authenticated user.';

-- ── Get current user's role ─────────────────────────────────────────────────
CREATE OR REPLACE FUNCTION public.current_user_role()
RETURNS public.app_role AS $$
  SELECT role FROM public.profiles
  WHERE auth_user_id = auth.uid()
    AND deleted_at IS NULL;
$$ LANGUAGE sql STABLE SECURITY DEFINER;

COMMENT ON FUNCTION public.current_user_role() IS 'Returns the app_role for the currently authenticated user.';

-- ── Check if current user is admin ──────────────────────────────────────────
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS boolean AS $$
  SELECT COALESCE(public.current_user_role() = 'admin', false);
$$ LANGUAGE sql STABLE SECURITY DEFINER;

COMMENT ON FUNCTION public.is_admin() IS 'Returns true if the current user has the admin role.';

-- ── Check if current user is agent or admin ─────────────────────────────────
CREATE OR REPLACE FUNCTION public.is_agent_or_admin()
RETURNS boolean AS $$
  SELECT COALESCE(public.current_user_role() IN ('agent', 'admin'), false);
$$ LANGUAGE sql STABLE SECURITY DEFINER;

COMMENT ON FUNCTION public.is_agent_or_admin() IS 'Returns true if the current user is an agent or admin.';

-- ── Check if user owns a comparison list ────────────────────────────────────
CREATE OR REPLACE FUNCTION public.owns_comparison_list(p_list_id uuid)
RETURNS boolean AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.comparison_lists
    WHERE id = p_list_id
      AND user_id = public.current_profile_id()
      AND deleted_at IS NULL
  );
$$ LANGUAGE sql STABLE SECURITY DEFINER;

COMMENT ON FUNCTION public.owns_comparison_list(uuid) IS 'Returns true if the current user owns the given comparison list.';
