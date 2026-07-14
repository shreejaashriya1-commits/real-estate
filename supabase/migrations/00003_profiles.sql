-- ============================================================================
-- Migration 003: Profiles Table
-- Haven Estate — Supabase Backend
-- ============================================================================

CREATE TABLE public.profiles (
  id             uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  auth_user_id   uuid NOT NULL UNIQUE REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name      text,
  avatar_url     text,
  phone          text,
  bio            text,
  role           public.app_role NOT NULL DEFAULT 'user',
  is_verified    boolean NOT NULL DEFAULT false,
  specialties    text[],
  license_number text,
  agency_name    text,

  -- Soft delete
  deleted_at     timestamptz,

  -- Timestamps
  created_at     timestamptz NOT NULL DEFAULT now(),
  updated_at     timestamptz NOT NULL DEFAULT now()
);

-- Indexes
CREATE INDEX idx_profiles_role ON public.profiles(role);
CREATE INDEX idx_profiles_deleted_at ON public.profiles(deleted_at) WHERE deleted_at IS NULL;

-- Auto-update updated_at
CREATE TRIGGER set_profiles_updated_at
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_updated_at();

-- Auto-create profile on auth signup
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_new_user();

COMMENT ON TABLE public.profiles IS 'User profiles linked 1:1 to auth.users. Stores role, agent details, and preferences.';
COMMENT ON COLUMN public.profiles.auth_user_id IS 'FK to auth.users(id). One profile per auth user.';
COMMENT ON COLUMN public.profiles.role IS 'App-level role: admin, agent, or user.';
COMMENT ON COLUMN public.profiles.deleted_at IS 'Soft delete timestamp. NULL = active.';
