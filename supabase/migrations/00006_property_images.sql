-- ============================================================================
-- Migration 006: Property Images Table
-- Haven Estate — Supabase Backend
-- ============================================================================

CREATE TABLE public.property_images (
  id            uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  property_id   uuid NOT NULL REFERENCES public.properties(id) ON DELETE CASCADE,
  storage_path  text NOT NULL,                  -- Path in property-images bucket
  alt_text      text,
  sort_order    integer NOT NULL DEFAULT 0,
  is_cover      boolean NOT NULL DEFAULT false,

  -- Soft delete
  deleted_at    timestamptz,

  -- Timestamps
  created_at    timestamptz NOT NULL DEFAULT now()
);

-- Indexes
CREATE INDEX idx_property_images_property ON public.property_images(property_id, sort_order) WHERE deleted_at IS NULL;
CREATE INDEX idx_property_images_cover    ON public.property_images(property_id) WHERE is_cover = true AND deleted_at IS NULL;

COMMENT ON TABLE public.property_images IS 'Images associated with property listings. Stored in Supabase Storage.';
COMMENT ON COLUMN public.property_images.storage_path IS 'Path within the property-images storage bucket.';
COMMENT ON COLUMN public.property_images.is_cover IS 'If true, this image is the primary/cover image for the property.';
