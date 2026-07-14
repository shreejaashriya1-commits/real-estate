-- ============================================================================
-- Migration 001: Extensions & Custom Enums
-- Haven Estate — Supabase Backend
-- ============================================================================

-- ── Extensions ──────────────────────────────────────────────────────────────
-- moddatetime: auto-update updated_at columns
CREATE EXTENSION IF NOT EXISTS moddatetime WITH SCHEMA extensions;

-- pgcrypto: gen_random_uuid() — available by default on Supabase
CREATE EXTENSION IF NOT EXISTS pgcrypto WITH SCHEMA extensions;

-- ── Custom Enums ────────────────────────────────────────────────────────────

-- User roles
CREATE TYPE public.app_role AS ENUM ('admin', 'agent', 'user');

-- Property listing status
CREATE TYPE public.listing_status AS ENUM (
  'draft',
  'active',
  'under_contract',
  'sold',
  'archived'
);

-- Property type
CREATE TYPE public.property_type AS ENUM (
  'house',
  'apartment',
  'condo',
  'townhouse',
  'villa',
  'land',
  'commercial',
  'industrial'
);

-- Lead status
CREATE TYPE public.lead_status AS ENUM (
  'new',
  'contacted',
  'qualified',
  'negotiating',
  'closed_won',
  'closed_lost'
);

-- Lead source
CREATE TYPE public.lead_source AS ENUM (
  'website',
  'referral',
  'social_media',
  'walk_in',
  'phone',
  'other'
);
