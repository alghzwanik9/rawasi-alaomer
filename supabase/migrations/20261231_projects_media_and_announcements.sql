-- ==============================================================================
-- Rawasi Al-Omar (رواسي العمر) — Public Projects Showcase Media & Announcements
-- File: supabase/migrations/20261231_projects_media_and_announcements.sql
--
-- 1. Adds `cover_image_url` to `public.projects` and updates
--    `public.public_projects_showcase` view (security_invoker = true).
-- 2. Creates `project-media` Storage bucket (public read, super_admin write).
-- 3. Creates `public.site_announcements` table with RLS (public read active,
--    super_admin full management).
-- ==============================================================================

-- 1. Add cover_image_url column to public.projects
ALTER TABLE public.projects
  ADD COLUMN IF NOT EXISTS cover_image_url text;

GRANT SELECT (cover_image_url) ON public.projects TO anon;

CREATE OR REPLACE VIEW public.public_projects_showcase
WITH (security_invoker = true) AS
SELECT
  id,
  title,
  pillar_slug,
  status,
  summary,
  outcomes_metrics,
  start_date,
  target_end_date,
  created_at,
  cover_image_url
FROM public.projects
WHERE is_public = true
  AND status IN ('planning', 'active', 'review', 'completed');

GRANT SELECT ON public.public_projects_showcase TO anon, authenticated, service_role;

-- 2. Create project-media Storage bucket (public read, super_admin write)
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'project-media',
  'project-media',
  true,
  10485760,
  ARRAY['image/jpeg', 'image/png', 'image/webp']
)
ON CONFLICT (id) DO UPDATE SET
  public = true,
  file_size_limit = 10485760,
  allowed_mime_types = ARRAY['image/jpeg', 'image/png', 'image/webp'];

DROP POLICY IF EXISTS "Public read project media" ON storage.objects;
DROP POLICY IF EXISTS "Super admin insert project media" ON storage.objects;
DROP POLICY IF EXISTS "Super admin update project media" ON storage.objects;
DROP POLICY IF EXISTS "Super admin delete project media" ON storage.objects;

CREATE POLICY "Public read project media"
  ON storage.objects
  FOR SELECT
  TO public
  USING (bucket_id = 'project-media');

CREATE POLICY "Super admin insert project media"
  ON storage.objects
  FOR INSERT
  TO authenticated
  WITH CHECK (
    bucket_id = 'project-media'
    AND public.get_my_role() = 'super_admin'
  );

CREATE POLICY "Super admin update project media"
  ON storage.objects
  FOR UPDATE
  TO authenticated
  USING (
    bucket_id = 'project-media'
    AND public.get_my_role() = 'super_admin'
  )
  WITH CHECK (
    bucket_id = 'project-media'
    AND public.get_my_role() = 'super_admin'
  );

CREATE POLICY "Super admin delete project media"
  ON storage.objects
  FOR DELETE
  TO authenticated
  USING (
    bucket_id = 'project-media'
    AND public.get_my_role() = 'super_admin'
  );

-- 3. Create public.site_announcements table
CREATE TABLE IF NOT EXISTS public.site_announcements (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  message text NOT NULL DEFAULT '',
  badge_label text NOT NULL DEFAULT 'إعلان',
  cta_label text,
  cta_url text,
  tone text NOT NULL DEFAULT 'info' CHECK (tone IN ('info', 'highlight', 'urgent')),
  is_active boolean NOT NULL DEFAULT false,
  display_order integer NOT NULL DEFAULT 0,
  created_by text,
  created_at timestamptz NOT NULL DEFAULT timezone('utc', now()),
  updated_at timestamptz NOT NULL DEFAULT timezone('utc', now())
);

ALTER TABLE public.site_announcements ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE public.site_announcements FROM anon;
GRANT SELECT ON TABLE public.site_announcements TO anon;
GRANT ALL ON TABLE public.site_announcements TO authenticated, service_role;

DROP POLICY IF EXISTS "public_read_active_announcements" ON public.site_announcements;
DROP POLICY IF EXISTS "super_admin_manage_announcements" ON public.site_announcements;

CREATE POLICY "public_read_active_announcements"
  ON public.site_announcements
  FOR SELECT
  TO anon, authenticated
  USING (is_active = true);

CREATE POLICY "super_admin_manage_announcements"
  ON public.site_announcements
  FOR ALL
  TO authenticated
  USING (public.get_my_role() = 'super_admin')
  WITH CHECK (public.get_my_role() = 'super_admin');
