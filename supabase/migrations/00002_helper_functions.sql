-- ============================================================================
-- Migration 002: Helper Functions
-- Haven Estate — Supabase Backend
-- ============================================================================

-- ── updated_at trigger function ─────────────────────────────────────────────
-- Generic trigger function to set updated_at = now() on every UPDATE.
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- ── Auto-create profile on auth signup ──────────────────────────────────────
-- Creates a profiles row whenever a new user signs up via Supabase Auth.
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (auth_user_id, full_name, role)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data ->> 'full_name', NEW.raw_user_meta_data ->> 'name', ''),
    COALESCE((NEW.raw_user_meta_data ->> 'role')::public.app_role, 'user'::public.app_role)
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = public;

-- ── Enforce max comparison items per list ───────────────────────────────────
-- Raises an exception if a comparison list already has 5 items.
CREATE OR REPLACE FUNCTION public.enforce_max_comparison_items()
RETURNS TRIGGER AS $$
DECLARE
  item_count integer;
BEGIN
  SELECT COUNT(*) INTO item_count
  FROM public.comparison_items
  WHERE list_id = NEW.list_id;

  IF item_count >= 5 THEN
    RAISE EXCEPTION 'A comparison list cannot have more than 5 properties.'
      USING ERRCODE = 'check_violation';
  END IF;

  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- ── Slug generator ──────────────────────────────────────────────────────────
-- Generates a URL-safe slug from a text value.
-- Appends a short random suffix to avoid collisions.
CREATE OR REPLACE FUNCTION public.generate_slug(title text)
RETURNS text AS $$
DECLARE
  base_slug text;
BEGIN
  -- Lowercase, replace non-alphanumeric with hyphens, trim hyphens
  base_slug := lower(regexp_replace(title, '[^a-zA-Z0-9]+', '-', 'g'));
  base_slug := trim(BOTH '-' FROM base_slug);
  -- Append 6-char random suffix
  base_slug := base_slug || '-' || substr(md5(random()::text), 1, 6);
  RETURN base_slug;
END;
$$ LANGUAGE plpgsql;
