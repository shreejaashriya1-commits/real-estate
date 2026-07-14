-- ============================================================================
-- Migration 014: Storage Buckets & Policies
-- Haven Estate — Supabase Backend
-- ============================================================================

-- ══════════════════════════════════════════════════════════════════════════════
-- Create Storage Buckets
-- ══════════════════════════════════════════════════════════════════════════════

-- Avatars bucket (private — authenticated read/write)
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'avatars',
  'avatars',
  false,
  2097152,  -- 2 MB
  ARRAY['image/jpeg', 'image/png', 'image/webp']
);

-- Property images bucket (public read, authenticated write)
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'property-images',
  'property-images',
  true,
  10485760,  -- 10 MB
  ARRAY['image/jpeg', 'image/png', 'image/webp', 'image/avif']
);

-- Documents bucket (private — authenticated only)
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'documents',
  'documents',
  false,
  26214400,  -- 25 MB
  ARRAY['application/pdf', 'image/jpeg', 'image/png']
);


-- ══════════════════════════════════════════════════════════════════════════════
-- AVATARS — Storage Policies
-- ══════════════════════════════════════════════════════════════════════════════

-- Authenticated users can view their own avatar
CREATE POLICY avatars_select_own
  ON storage.objects FOR SELECT
  TO authenticated
  USING (
    bucket_id = 'avatars'
    AND (storage.foldername(name))[1] = auth.uid()::text
  );

-- Authenticated users can upload their own avatar
CREATE POLICY avatars_insert_own
  ON storage.objects FOR INSERT
  TO authenticated
  WITH CHECK (
    bucket_id = 'avatars'
    AND (storage.foldername(name))[1] = auth.uid()::text
  );

-- Authenticated users can update their own avatar
CREATE POLICY avatars_update_own
  ON storage.objects FOR UPDATE
  TO authenticated
  USING (
    bucket_id = 'avatars'
    AND (storage.foldername(name))[1] = auth.uid()::text
  );

-- Authenticated users can delete their own avatar
CREATE POLICY avatars_delete_own
  ON storage.objects FOR DELETE
  TO authenticated
  USING (
    bucket_id = 'avatars'
    AND (storage.foldername(name))[1] = auth.uid()::text
  );


-- ══════════════════════════════════════════════════════════════════════════════
-- PROPERTY IMAGES — Storage Policies
-- ══════════════════════════════════════════════════════════════════════════════

-- Anyone can view property images (public bucket, but explicit policy)
CREATE POLICY property_images_storage_select_public
  ON storage.objects FOR SELECT
  TO anon, authenticated
  USING (bucket_id = 'property-images');

-- Agents and admins can upload property images
CREATE POLICY property_images_storage_insert_agent
  ON storage.objects FOR INSERT
  TO authenticated
  WITH CHECK (
    bucket_id = 'property-images'
    AND public.is_agent_or_admin()
  );

-- Agents and admins can update property images
CREATE POLICY property_images_storage_update_agent
  ON storage.objects FOR UPDATE
  TO authenticated
  USING (
    bucket_id = 'property-images'
    AND public.is_agent_or_admin()
  );

-- Agents and admins can delete property images
CREATE POLICY property_images_storage_delete_agent
  ON storage.objects FOR DELETE
  TO authenticated
  USING (
    bucket_id = 'property-images'
    AND public.is_agent_or_admin()
  );


-- ══════════════════════════════════════════════════════════════════════════════
-- DOCUMENTS — Storage Policies
-- ══════════════════════════════════════════════════════════════════════════════

-- Authenticated users can view their own documents; admins can view all
CREATE POLICY documents_select_own
  ON storage.objects FOR SELECT
  TO authenticated
  USING (
    bucket_id = 'documents'
    AND (
      (storage.foldername(name))[1] = auth.uid()::text
      OR public.is_admin()
    )
  );

-- Authenticated users can upload to their own folder
CREATE POLICY documents_insert_own
  ON storage.objects FOR INSERT
  TO authenticated
  WITH CHECK (
    bucket_id = 'documents'
    AND (storage.foldername(name))[1] = auth.uid()::text
  );

-- Only admins can delete documents
CREATE POLICY documents_delete_admin
  ON storage.objects FOR DELETE
  TO authenticated
  USING (
    bucket_id = 'documents'
    AND public.is_admin()
  );
