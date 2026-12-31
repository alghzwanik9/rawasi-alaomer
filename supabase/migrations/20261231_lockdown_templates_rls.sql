-- ==============================================================================
-- Rawasi Al-Omar (رواسي العمر) — Lock Down Template Writes to super_admin Only
-- File: supabase/migrations/20261231_lockdown_templates_rls.sql
--
-- Keeps public SELECT on published Marjea templates for visitors, removes
-- overly permissive public/generic-authenticated INSERT/UPDATE/DELETE policies,
-- and restricts mutations strictly to active super_admin (or service_role).
-- ==============================================================================

-- 1) public.procedure_templates
DROP POLICY IF EXISTS "Public update procedure templates" ON public.procedure_templates;
DROP POLICY IF EXISTS "Super admin manage procedure templates" ON public.procedure_templates;

CREATE POLICY "Super admin manage procedure templates"
  ON public.procedure_templates
  FOR ALL
  TO authenticated
  USING (public.get_my_role() = 'super_admin')
  WITH CHECK (public.get_my_role() = 'super_admin');

-- 2) storage.objects (bucket: marjea-templates)
DROP POLICY IF EXISTS "Public insert templates" ON storage.objects;
DROP POLICY IF EXISTS "Public update templates" ON storage.objects;
DROP POLICY IF EXISTS "Staff insert templates" ON storage.objects;
DROP POLICY IF EXISTS "Staff update templates" ON storage.objects;
DROP POLICY IF EXISTS "Staff delete templates" ON storage.objects;
DROP POLICY IF EXISTS "Super admin insert templates" ON storage.objects;
DROP POLICY IF EXISTS "Super admin update templates" ON storage.objects;
DROP POLICY IF EXISTS "Super admin delete templates" ON storage.objects;

CREATE POLICY "Super admin insert templates"
  ON storage.objects
  FOR INSERT
  TO authenticated
  WITH CHECK (
    bucket_id = 'marjea-templates'
    AND public.get_my_role() = 'super_admin'
  );

CREATE POLICY "Super admin update templates"
  ON storage.objects
  FOR UPDATE
  TO authenticated
  USING (
    bucket_id = 'marjea-templates'
    AND public.get_my_role() = 'super_admin'
  )
  WITH CHECK (
    bucket_id = 'marjea-templates'
    AND public.get_my_role() = 'super_admin'
  );

CREATE POLICY "Super admin delete templates"
  ON storage.objects
  FOR DELETE
  TO authenticated
  USING (
    bucket_id = 'marjea-templates'
    AND public.get_my_role() = 'super_admin'
  );
