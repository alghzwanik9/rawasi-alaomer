-- ==============================================================================
-- Rawasi Al-Omar (رواسي العمر) — Security Advisor Hardening Migration
-- File: supabase/migrations/20261227_security_hardening.sql
--
-- Resolves:
--   1. 0010_security_definer_view (ERROR) on public.public_projects_showcase
--      -> Switches view to security_invoker = true, grants anon ONLY safe
--         public columns on public.projects (omits inquiry_id, organization_id,
--         owner_id, is_public), and adds a row policy limited to public rows.
--   2. 0011_function_search_path_mutable / 0028 / 0029 (WARN) on
--      public.increment_template_download(text)
--      -> Pins SET search_path = public and restricts EXECUTE strictly to
--         service_role (called server-side by /api/marjea/templates/download).
-- ==============================================================================

-- 1) Convert public_projects_showcase to security_invoker = true --------------
ALTER VIEW public.public_projects_showcase SET (security_invoker = true);

-- Grant anon SELECT strictly on non-sensitive showcase columns only.
-- Internal columns (inquiry_id, organization_id, owner_id) remain inaccessible.
REVOKE ALL ON TABLE public.projects FROM anon;
GRANT SELECT (
  id,
  title,
  pillar_slug,
  status,
  summary,
  outcomes_metrics,
  start_date,
  target_end_date,
  created_at
) ON public.projects TO anon;

-- Explicit RLS policy allowing read of public showcase rows only.
DROP POLICY IF EXISTS "public_read_showcase_projects" ON public.projects;
CREATE POLICY "public_read_showcase_projects"
  ON public.projects
  FOR SELECT
  TO anon, authenticated
  USING (
    is_public = true
    AND status IN ('planning', 'active', 'review', 'completed')
  );

-- 2) Harden public.increment_template_download(text) --------------------------
CREATE OR REPLACE FUNCTION public.increment_template_download(template_id text)
RETURNS integer
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $function$
DECLARE
  new_count integer;
BEGIN
  UPDATE public.procedure_templates
  SET download_count = COALESCE(download_count, 0) + 1
  WHERE id = template_id
  RETURNING download_count INTO new_count;

  RETURN COALESCE(new_count, 0);
END;
$function$;

REVOKE ALL ON FUNCTION public.increment_template_download(text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.increment_template_download(text) TO service_role;
