-- ============================================================================
-- Migration 013: Row Level Security Policies
-- Haven Estate — Supabase Backend
-- ============================================================================

-- ══════════════════════════════════════════════════════════════════════════════
-- Enable RLS on ALL tables
-- ══════════════════════════════════════════════════════════════════════════════
ALTER TABLE public.profiles          ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.categories        ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.properties        ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.property_images   ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.leads             ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.favorites         ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.recently_viewed   ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.comparison_lists  ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.comparison_items  ENABLE ROW LEVEL SECURITY;


-- ══════════════════════════════════════════════════════════════════════════════
-- PROFILES
-- ══════════════════════════════════════════════════════════════════════════════

-- Anyone can view non-deleted profiles (public directory)
CREATE POLICY profiles_select_public
  ON public.profiles FOR SELECT
  USING (deleted_at IS NULL);

-- Authenticated users can update their own profile
CREATE POLICY profiles_update_own
  ON public.profiles FOR UPDATE
  TO authenticated
  USING (auth_user_id = auth.uid() AND deleted_at IS NULL)
  WITH CHECK (auth_user_id = auth.uid() AND deleted_at IS NULL);

-- Admins can update any profile (role changes, verification)
CREATE POLICY profiles_update_admin
  ON public.profiles FOR UPDATE
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- Admins can soft-delete profiles
CREATE POLICY profiles_delete_admin
  ON public.profiles FOR DELETE
  TO authenticated
  USING (public.is_admin());


-- ══════════════════════════════════════════════════════════════════════════════
-- CATEGORIES
-- ══════════════════════════════════════════════════════════════════════════════

-- Anyone can view active categories
CREATE POLICY categories_select_active
  ON public.categories FOR SELECT
  USING (
    (is_active = true AND deleted_at IS NULL)
    OR public.is_admin()
  );

-- Only admins can insert categories
CREATE POLICY categories_insert_admin
  ON public.categories FOR INSERT
  TO authenticated
  WITH CHECK (public.is_admin());

-- Only admins can update categories
CREATE POLICY categories_update_admin
  ON public.categories FOR UPDATE
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- Only admins can delete categories
CREATE POLICY categories_delete_admin
  ON public.categories FOR DELETE
  TO authenticated
  USING (public.is_admin());


-- ══════════════════════════════════════════════════════════════════════════════
-- PROPERTIES
-- ══════════════════════════════════════════════════════════════════════════════

-- Public: anyone can view active, published, non-deleted properties
CREATE POLICY properties_select_public
  ON public.properties FOR SELECT
  USING (
    (status = 'active' AND published_at IS NOT NULL AND deleted_at IS NULL)
    OR (agent_id = public.current_profile_id() AND deleted_at IS NULL)  -- agent sees own
    OR public.is_admin()                                                 -- admin sees all
  );

-- Agents can insert properties (agent_id must be their own profile)
CREATE POLICY properties_insert_agent
  ON public.properties FOR INSERT
  TO authenticated
  WITH CHECK (
    agent_id = public.current_profile_id()
    AND public.is_agent_or_admin()
  );

-- Agents can update their own properties; admins can update any
CREATE POLICY properties_update_own
  ON public.properties FOR UPDATE
  TO authenticated
  USING (
    (agent_id = public.current_profile_id() AND deleted_at IS NULL)
    OR public.is_admin()
  )
  WITH CHECK (
    (agent_id = public.current_profile_id())
    OR public.is_admin()
  );

-- Agents can delete own drafts; admins can delete any
CREATE POLICY properties_delete_own_draft
  ON public.properties FOR DELETE
  TO authenticated
  USING (
    (agent_id = public.current_profile_id() AND status = 'draft')
    OR public.is_admin()
  );


-- ══════════════════════════════════════════════════════════════════════════════
-- PROPERTY IMAGES
-- ══════════════════════════════════════════════════════════════════════════════

-- Anyone can view images for publicly visible properties
CREATE POLICY property_images_select_public
  ON public.property_images FOR SELECT
  USING (
    deleted_at IS NULL
    AND (
      EXISTS (
        SELECT 1 FROM public.properties p
        WHERE p.id = property_id
          AND p.status = 'active'
          AND p.published_at IS NOT NULL
          AND p.deleted_at IS NULL
      )
      OR EXISTS (
        SELECT 1 FROM public.properties p
        WHERE p.id = property_id
          AND p.agent_id = public.current_profile_id()
      )
      OR public.is_admin()
    )
  );

-- Agents can insert images for their own properties
CREATE POLICY property_images_insert_agent
  ON public.property_images FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.properties p
      WHERE p.id = property_id
        AND p.agent_id = public.current_profile_id()
    )
    OR public.is_admin()
  );

-- Agents can update images for their own properties
CREATE POLICY property_images_update_agent
  ON public.property_images FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM public.properties p
      WHERE p.id = property_id
        AND p.agent_id = public.current_profile_id()
    )
    OR public.is_admin()
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.properties p
      WHERE p.id = property_id
        AND p.agent_id = public.current_profile_id()
    )
    OR public.is_admin()
  );

-- Agents can delete images for their own properties
CREATE POLICY property_images_delete_agent
  ON public.property_images FOR DELETE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM public.properties p
      WHERE p.id = property_id
        AND p.agent_id = public.current_profile_id()
    )
    OR public.is_admin()
  );


-- ══════════════════════════════════════════════════════════════════════════════
-- LEADS
-- ══════════════════════════════════════════════════════════════════════════════

-- Anyone (including anon) can insert leads (contact form)
CREATE POLICY leads_insert_public
  ON public.leads FOR INSERT
  WITH CHECK (true);

-- Users see their own submitted leads; agents see assigned leads; admins see all
CREATE POLICY leads_select_own
  ON public.leads FOR SELECT
  TO authenticated
  USING (
    deleted_at IS NULL
    AND (
      user_id = public.current_profile_id()
      OR agent_id = public.current_profile_id()
      OR public.is_admin()
    )
  );

-- Agents can update their assigned leads (status changes)
CREATE POLICY leads_update_assigned_agent
  ON public.leads FOR UPDATE
  TO authenticated
  USING (
    (agent_id = public.current_profile_id() AND deleted_at IS NULL)
    OR public.is_admin()
  )
  WITH CHECK (
    (agent_id = public.current_profile_id())
    OR public.is_admin()
  );

-- Only admins can delete leads
CREATE POLICY leads_delete_admin
  ON public.leads FOR DELETE
  TO authenticated
  USING (public.is_admin());


-- ══════════════════════════════════════════════════════════════════════════════
-- FAVORITES
-- ══════════════════════════════════════════════════════════════════════════════

-- Users see their own favorites
CREATE POLICY favorites_select_own
  ON public.favorites FOR SELECT
  TO authenticated
  USING (
    user_id = public.current_profile_id()
    OR public.is_admin()
  );

-- Users can add favorites (must be their own profile)
CREATE POLICY favorites_insert_own
  ON public.favorites FOR INSERT
  TO authenticated
  WITH CHECK (user_id = public.current_profile_id());

-- Users can remove their own favorites
CREATE POLICY favorites_delete_own
  ON public.favorites FOR DELETE
  TO authenticated
  USING (
    user_id = public.current_profile_id()
    OR public.is_admin()
  );


-- ══════════════════════════════════════════════════════════════════════════════
-- RECENTLY VIEWED
-- ══════════════════════════════════════════════════════════════════════════════

-- Users see their own recently viewed
CREATE POLICY recently_viewed_select_own
  ON public.recently_viewed FOR SELECT
  TO authenticated
  USING (
    user_id = public.current_profile_id()
    OR public.is_admin()
  );

-- Users can insert/upsert their own views
CREATE POLICY recently_viewed_insert_own
  ON public.recently_viewed FOR INSERT
  TO authenticated
  WITH CHECK (user_id = public.current_profile_id());

-- Allow upsert (ON CONFLICT UPDATE) by permitting updates
CREATE POLICY recently_viewed_update_own
  ON public.recently_viewed FOR UPDATE
  TO authenticated
  USING (user_id = public.current_profile_id())
  WITH CHECK (user_id = public.current_profile_id());

-- Users can clear their own history
CREATE POLICY recently_viewed_delete_own
  ON public.recently_viewed FOR DELETE
  TO authenticated
  USING (
    user_id = public.current_profile_id()
    OR public.is_admin()
  );


-- ══════════════════════════════════════════════════════════════════════════════
-- COMPARISON LISTS
-- ══════════════════════════════════════════════════════════════════════════════

-- Users see their own comparison lists
CREATE POLICY comparison_lists_select_own
  ON public.comparison_lists FOR SELECT
  TO authenticated
  USING (
    (user_id = public.current_profile_id() AND deleted_at IS NULL)
    OR public.is_admin()
  );

-- Users can create comparison lists
CREATE POLICY comparison_lists_insert_own
  ON public.comparison_lists FOR INSERT
  TO authenticated
  WITH CHECK (user_id = public.current_profile_id());

-- Users can update their own lists
CREATE POLICY comparison_lists_update_own
  ON public.comparison_lists FOR UPDATE
  TO authenticated
  USING (
    (user_id = public.current_profile_id() AND deleted_at IS NULL)
    OR public.is_admin()
  )
  WITH CHECK (
    (user_id = public.current_profile_id())
    OR public.is_admin()
  );

-- Users can delete their own lists
CREATE POLICY comparison_lists_delete_own
  ON public.comparison_lists FOR DELETE
  TO authenticated
  USING (
    user_id = public.current_profile_id()
    OR public.is_admin()
  );


-- ══════════════════════════════════════════════════════════════════════════════
-- COMPARISON ITEMS
-- ══════════════════════════════════════════════════════════════════════════════

-- Users can view items in their own lists
CREATE POLICY comparison_items_select_own
  ON public.comparison_items FOR SELECT
  TO authenticated
  USING (
    public.owns_comparison_list(list_id)
    OR public.is_admin()
  );

-- Users can add items to their own lists
CREATE POLICY comparison_items_insert_own
  ON public.comparison_items FOR INSERT
  TO authenticated
  WITH CHECK (
    public.owns_comparison_list(list_id)
  );

-- Users can remove items from their own lists
CREATE POLICY comparison_items_delete_own
  ON public.comparison_items FOR DELETE
  TO authenticated
  USING (
    public.owns_comparison_list(list_id)
    OR public.is_admin()
  );
