-- ============================================================================
-- Migration 007: Leads Table
-- Haven Estate — Supabase Backend
-- ============================================================================

CREATE TABLE public.leads (
  id            uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  property_id   uuid REFERENCES public.properties(id) ON DELETE CASCADE,
  user_id       uuid REFERENCES public.profiles(id) ON DELETE SET NULL,
  agent_id      uuid REFERENCES public.profiles(id) ON DELETE SET NULL,

  -- Contact info (supports both guest and authenticated users)
  name          text NOT NULL,
  email         text NOT NULL,
  phone         text,
  message       text,

  -- Lead management
  status        public.lead_status NOT NULL DEFAULT 'new',
  source        public.lead_source NOT NULL DEFAULT 'website',

  -- Soft delete
  deleted_at    timestamptz,

  -- Timestamps
  created_at    timestamptz NOT NULL DEFAULT now(),
  updated_at    timestamptz NOT NULL DEFAULT now()
);

-- Indexes
CREATE INDEX idx_leads_agent_status  ON public.leads(agent_id, status) WHERE deleted_at IS NULL;
CREATE INDEX idx_leads_user          ON public.leads(user_id) WHERE deleted_at IS NULL;
CREATE INDEX idx_leads_property      ON public.leads(property_id) WHERE deleted_at IS NULL;
CREATE INDEX idx_leads_status        ON public.leads(status) WHERE deleted_at IS NULL;
CREATE INDEX idx_leads_deleted_at    ON public.leads(deleted_at) WHERE deleted_at IS NULL;

-- Auto-update updated_at
CREATE TRIGGER set_leads_updated_at
  BEFORE UPDATE ON public.leads
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_updated_at();

COMMENT ON TABLE public.leads IS 'Property inquiries/leads from users (guests or authenticated).';
COMMENT ON COLUMN public.leads.user_id IS 'NULL for guest (unauthenticated) submissions.';
COMMENT ON COLUMN public.leads.agent_id IS 'The agent assigned to handle this lead.';
