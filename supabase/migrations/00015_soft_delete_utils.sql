-- ============================================================================
-- Migration 015: Soft Delete Utilities
-- Haven Estate — Supabase Backend
-- ============================================================================

-- ── Generic soft delete function ────────────────────────────────────────────
-- Sets deleted_at = now() instead of actually deleting the row.
-- Usage: SELECT public.soft_delete('properties', 'uuid-here');
CREATE OR REPLACE FUNCTION public.soft_delete(
  p_table text,
  p_id uuid
)
RETURNS void AS $$
BEGIN
  EXECUTE format(
    'UPDATE public.%I SET deleted_at = now() WHERE id = $1 AND deleted_at IS NULL',
    p_table
  ) USING p_id;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

COMMENT ON FUNCTION public.soft_delete(text, uuid) IS 'Soft-deletes a row by setting deleted_at = now().';

-- ── Restore soft-deleted row ────────────────────────────────────────────────
CREATE OR REPLACE FUNCTION public.restore_soft_delete(
  p_table text,
  p_id uuid
)
RETURNS void AS $$
BEGIN
  EXECUTE format(
    'UPDATE public.%I SET deleted_at = NULL WHERE id = $1 AND deleted_at IS NOT NULL',
    p_table
  ) USING p_id;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

COMMENT ON FUNCTION public.restore_soft_delete(text, uuid) IS 'Restores a soft-deleted row by setting deleted_at = NULL.';

-- ── Purge permanently ───────────────────────────────────────────────────────
-- Hard-deletes rows that have been soft-deleted for longer than a given interval.
-- Intended for pg_cron or manual cleanup.
-- Usage: SELECT public.purge_deleted('properties', '90 days');
CREATE OR REPLACE FUNCTION public.purge_deleted(
  p_table text,
  p_older_than interval DEFAULT '90 days'
)
RETURNS integer AS $$
DECLARE
  deleted_count integer;
BEGIN
  EXECUTE format(
    'DELETE FROM public.%I WHERE deleted_at IS NOT NULL AND deleted_at < now() - $1',
    p_table
  ) USING p_older_than;
  GET DIAGNOSTICS deleted_count = ROW_COUNT;
  RETURN deleted_count;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

COMMENT ON FUNCTION public.purge_deleted(text, interval) IS 'Permanently deletes soft-deleted rows older than the given interval.';
