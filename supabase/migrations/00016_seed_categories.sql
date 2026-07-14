-- ============================================================================
-- Migration 016: Seed Categories
-- Haven Estate — Supabase Backend
-- ============================================================================

-- ── Default property categories ─────────────────────────────────────────────
INSERT INTO public.categories (name, slug, description, icon, sort_order, is_active) VALUES
  ('Residential',  'residential',  'Single-family homes and residential properties',  'Home',       1, true),
  ('Apartment',    'apartment',    'Apartments and multi-unit dwellings',              'Building2',  2, true),
  ('Condo',        'condo',        'Condominiums and co-ops',                          'Building',   3, true),
  ('Townhouse',    'townhouse',    'Townhouses and row homes',                         'Hotel',      4, true),
  ('Villa',        'villa',        'Luxury villas and estates',                        'Castle',     5, true),
  ('Land',         'land',         'Vacant land and lots',                             'Mountain',   6, true),
  ('Commercial',   'commercial',   'Office spaces, retail, and commercial properties', 'Store',      7, true),
  ('Industrial',   'industrial',   'Warehouses, factories, and industrial spaces',     'Factory',    8, true)
ON CONFLICT (slug) DO NOTHING;
