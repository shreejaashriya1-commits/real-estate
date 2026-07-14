-- ============================================================================
-- Migration 011: Database Views
-- Haven Estate — Supabase Backend
-- ============================================================================

-- ── Public Properties View ──────────────────────────────────────────────────
-- Active, published properties with cover image and agent name.
-- Used for listing pages and search results.
CREATE OR REPLACE VIEW public.v_public_properties AS
SELECT
  p.id,
  p.title,
  p.slug,
  p.description,
  p.price,
  p.status,
  p.type,
  p.address_line,
  p.city,
  p.state,
  p.zip_code,
  p.country,
  p.latitude,
  p.longitude,
  p.bedrooms,
  p.bathrooms,
  p.area_sqft,
  p.year_built,
  p.amenities,
  p.is_featured,
  p.published_at,
  p.created_at,

  -- Agent info
  p.agent_id,
  pr.full_name    AS agent_name,
  pr.avatar_url   AS agent_avatar,
  pr.phone        AS agent_phone,

  -- Category info
  p.category_id,
  c.name          AS category_name,
  c.slug          AS category_slug,

  -- Cover image
  pi.storage_path AS cover_image_path,
  pi.alt_text     AS cover_image_alt
FROM public.properties p
LEFT JOIN public.profiles pr ON pr.id = p.agent_id AND pr.deleted_at IS NULL
LEFT JOIN public.categories c ON c.id = p.category_id AND c.deleted_at IS NULL
LEFT JOIN public.property_images pi ON pi.property_id = p.id
  AND pi.is_cover = true
  AND pi.deleted_at IS NULL
WHERE p.status = 'active'
  AND p.published_at IS NOT NULL
  AND p.deleted_at IS NULL;

COMMENT ON VIEW public.v_public_properties IS 'Active, published properties with agent name, category, and cover image.';

-- ── Agent Profiles View ─────────────────────────────────────────────────────
-- Verified agents with their listing count.
CREATE OR REPLACE VIEW public.v_agent_profiles AS
SELECT
  p.id,
  p.auth_user_id,
  p.full_name,
  p.avatar_url,
  p.phone,
  p.bio,
  p.specialties,
  p.license_number,
  p.agency_name,
  p.is_verified,
  p.created_at,
  COUNT(prop.id) FILTER (
    WHERE prop.status = 'active'
      AND prop.published_at IS NOT NULL
      AND prop.deleted_at IS NULL
  ) AS active_listings_count
FROM public.profiles p
LEFT JOIN public.properties prop ON prop.agent_id = p.id
WHERE p.role = 'agent'
  AND p.deleted_at IS NULL
GROUP BY p.id;

COMMENT ON VIEW public.v_agent_profiles IS 'Agent profiles with active listing count.';

-- ── Lead Summary View ───────────────────────────────────────────────────────
-- Leads with property title and user name for the agent dashboard.
CREATE OR REPLACE VIEW public.v_lead_summary AS
SELECT
  l.id,
  l.name          AS lead_name,
  l.email         AS lead_email,
  l.phone         AS lead_phone,
  l.message,
  l.status,
  l.source,
  l.created_at,
  l.updated_at,

  -- Property info
  l.property_id,
  p.title         AS property_title,
  p.slug          AS property_slug,

  -- Agent info
  l.agent_id,
  ag.full_name    AS agent_name,

  -- Submitter info
  l.user_id,
  su.full_name    AS submitter_name
FROM public.leads l
LEFT JOIN public.properties p   ON p.id = l.property_id
LEFT JOIN public.profiles ag    ON ag.id = l.agent_id
LEFT JOIN public.profiles su    ON su.id = l.user_id
WHERE l.deleted_at IS NULL;

COMMENT ON VIEW public.v_lead_summary IS 'Leads enriched with property title, agent name, and submitter name.';
