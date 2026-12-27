-- ==============================================================================
-- Rawasi Al-Omar (رواسي العمر) — Phase 2 Ecosystem Expansion Migration
-- File: supabase/migrations/20261224_ecosystem_expansion.sql
--
-- Extends existing public.inquiries, public.staff_profiles (TEXT PK), and
-- public.audit_logs without replacing or altering existing API contracts.
-- Fully idempotent and safe to re-run in the Supabase SQL Editor.
-- ==============================================================================

-- Ensure UUID extension is enabled (matches supabase/schema.sql)
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ------------------------------------------------------------------------------
-- 1. AUTH / RBAC IDENTITY HELPERS (used by RLS policies)
--    Matches authenticated JWT email case-insensitively against active staff.
-- ------------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.get_my_email()
RETURNS TEXT
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT lower(coalesce(auth.jwt() ->> 'email', ''));
$$;

CREATE OR REPLACE FUNCTION public.get_my_role()
RETURNS TEXT
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT sp.role_id
  FROM public.staff_profiles sp
  WHERE lower(sp.email) = public.get_my_email()
    AND sp.status = 'نشط'
  LIMIT 1;
$$;

CREATE OR REPLACE FUNCTION public.get_my_staff_id()
RETURNS TEXT
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT sp.id
  FROM public.staff_profiles sp
  WHERE lower(sp.email) = public.get_my_email()
    AND sp.status = 'نشط'
  LIMIT 1;
$$;

-- ------------------------------------------------------------------------------
-- 2. ORGANIZATIONS (Partner Associations, Waqfs, Donors & Entities)
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.organizations (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  entity_type TEXT NOT NULL,
  city TEXT DEFAULT 'الطائف',
  contact_name TEXT,
  contact_email TEXT,
  contact_phone TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

CREATE INDEX IF NOT EXISTS idx_organizations_entity_type
  ON public.organizations(entity_type);
CREATE INDEX IF NOT EXISTS idx_organizations_name
  ON public.organizations(name);

-- ------------------------------------------------------------------------------
-- 3. PROJECTS (Executive & Technical Projects linked to inquiries & orgs)
--    Note: staff_profiles.id is TEXT in supabase/schema.sql.
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.projects (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  inquiry_id UUID REFERENCES public.inquiries(id) ON DELETE SET NULL,
  organization_id UUID NOT NULL REFERENCES public.organizations(id) ON DELETE RESTRICT,
  title TEXT NOT NULL,
  pillar_slug TEXT NOT NULL CHECK (
    pillar_slug IN (
      'tech-solutions',
      'project-execution',
      'future-enablers',
      'technical-enablement'
    )
  ),
  status TEXT NOT NULL DEFAULT 'planning' CHECK (
    status IN ('planning', 'active', 'review', 'completed', 'archived')
  ),
  owner_id TEXT REFERENCES public.staff_profiles(id) ON DELETE SET NULL,
  summary TEXT,
  outcomes_metrics JSONB NOT NULL DEFAULT '{}'::jsonb,
  is_public BOOLEAN NOT NULL DEFAULT false,
  start_date DATE,
  target_end_date DATE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

CREATE INDEX IF NOT EXISTS idx_projects_inquiry_id
  ON public.projects(inquiry_id);
CREATE UNIQUE INDEX IF NOT EXISTS idx_projects_inquiry_id_unique
  ON public.projects(inquiry_id)
  WHERE inquiry_id IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_projects_organization_id
  ON public.projects(organization_id);
CREATE INDEX IF NOT EXISTS idx_projects_owner_id
  ON public.projects(owner_id);
CREATE INDEX IF NOT EXISTS idx_projects_pillar_slug
  ON public.projects(pillar_slug);
CREATE INDEX IF NOT EXISTS idx_projects_status
  ON public.projects(status);
CREATE INDEX IF NOT EXISTS idx_projects_is_public
  ON public.projects(is_public)
  WHERE is_public = true;

-- ------------------------------------------------------------------------------
-- 4. TASKS (Execution Tasks tied to projects and optionally meeting decisions)
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.tasks (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  project_id UUID NOT NULL REFERENCES public.projects(id) ON DELETE CASCADE,
  meeting_decision_id UUID, -- FK added after public.meeting_decisions exists
  title TEXT NOT NULL,
  description TEXT,
  status TEXT NOT NULL DEFAULT 'todo' CHECK (
    status IN ('todo', 'in_progress', 'blocked', 'done')
  ),
  priority TEXT NOT NULL DEFAULT 'medium' CHECK (
    priority IN ('low', 'medium', 'high')
  ),
  assignee_id TEXT REFERENCES public.staff_profiles(id) ON DELETE SET NULL,
  due_date DATE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

CREATE INDEX IF NOT EXISTS idx_tasks_project_id
  ON public.tasks(project_id);
CREATE INDEX IF NOT EXISTS idx_tasks_meeting_decision_id
  ON public.tasks(meeting_decision_id)
  WHERE meeting_decision_id IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_tasks_assignee_id
  ON public.tasks(assignee_id);
CREATE INDEX IF NOT EXISTS idx_tasks_status
  ON public.tasks(status);
CREATE INDEX IF NOT EXISTS idx_tasks_due_date
  ON public.tasks(due_date)
  WHERE due_date IS NOT NULL;

-- ------------------------------------------------------------------------------
-- 5. MEETINGS (Coordination Meetings optionally linked to a project)
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.meetings (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  project_id UUID REFERENCES public.projects(id) ON DELETE SET NULL,
  title TEXT NOT NULL,
  agenda TEXT,
  minutes TEXT,
  meeting_date TIMESTAMPTZ NOT NULL,
  attendees JSONB NOT NULL DEFAULT '[]'::jsonb,
  organizer_id TEXT REFERENCES public.staff_profiles(id) ON DELETE SET NULL,
  status TEXT NOT NULL DEFAULT 'scheduled' CHECK (
    status IN ('scheduled', 'completed', 'archived')
  ),
  created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

CREATE INDEX IF NOT EXISTS idx_meetings_project_id
  ON public.meetings(project_id);
CREATE INDEX IF NOT EXISTS idx_meetings_organizer_id
  ON public.meetings(organizer_id);
CREATE INDEX IF NOT EXISTS idx_meetings_meeting_date
  ON public.meetings(meeting_date DESC);
CREATE INDEX IF NOT EXISTS idx_meetings_status
  ON public.meetings(status);

-- ------------------------------------------------------------------------------
-- 6. MEETING_DECISIONS (Actionable decisions convertible 1-click into tasks)
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.meeting_decisions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  meeting_id UUID NOT NULL REFERENCES public.meetings(id) ON DELETE CASCADE,
  decision_text TEXT NOT NULL,
  owner_id TEXT REFERENCES public.staff_profiles(id) ON DELETE SET NULL,
  due_date DATE,
  status TEXT NOT NULL DEFAULT 'open' CHECK (
    status IN ('open', 'in_progress', 'done')
  ),
  converted_task_id UUID REFERENCES public.tasks(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

CREATE INDEX IF NOT EXISTS idx_meeting_decisions_meeting_id
  ON public.meeting_decisions(meeting_id);
CREATE INDEX IF NOT EXISTS idx_meeting_decisions_owner_id
  ON public.meeting_decisions(owner_id);
CREATE INDEX IF NOT EXISTS idx_meeting_decisions_status
  ON public.meeting_decisions(status);
CREATE INDEX IF NOT EXISTS idx_meeting_decisions_converted_task_id
  ON public.meeting_decisions(converted_task_id)
  WHERE converted_task_id IS NOT NULL;

-- Add the circular FK from tasks.meeting_decision_id -> meeting_decisions.id
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1
    FROM pg_constraint
    WHERE conname = 'fk_tasks_meeting_decision'
      AND conrelid = 'public.tasks'::regclass
  ) THEN
    ALTER TABLE public.tasks
      ADD CONSTRAINT fk_tasks_meeting_decision
      FOREIGN KEY (meeting_decision_id)
      REFERENCES public.meeting_decisions(id)
      ON DELETE SET NULL;
  END IF;
END $$;

-- ------------------------------------------------------------------------------
-- 7. RECURSION-FREE RLS PREDICATE HELPERS
--    SECURITY DEFINER prevents circular policy evaluation between
--    projects <-> tasks <-> meetings <-> meeting_decisions <-> organizations.
-- ------------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.is_project_owner(p_project_id UUID)
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.projects p
    WHERE p.id = p_project_id
      AND p.owner_id = public.get_my_staff_id()
  );
$$;

CREATE OR REPLACE FUNCTION public.has_assigned_task_in_project(p_project_id UUID)
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.tasks t
    WHERE t.project_id = p_project_id
      AND t.assignee_id = public.get_my_staff_id()
  );
$$;

CREATE OR REPLACE FUNCTION public.can_access_organization(p_organization_id UUID)
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.projects p
    WHERE p.organization_id = p_organization_id
      AND (
        p.owner_id = public.get_my_staff_id()
        OR EXISTS (
          SELECT 1
          FROM public.tasks t
          WHERE t.project_id = p.id
            AND t.assignee_id = public.get_my_staff_id()
        )
      )
  );
$$;

CREATE OR REPLACE FUNCTION public.is_meeting_participant(p_meeting_id UUID)
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.meetings m
    WHERE m.id = p_meeting_id
      AND (
        m.organizer_id = public.get_my_staff_id()
        OR (
          m.project_id IS NOT NULL
          AND public.is_project_owner(m.project_id)
        )
        OR (
          jsonb_typeof(m.attendees) = 'array'
          AND (
            m.attendees @> to_jsonb(ARRAY[public.get_my_email()])
            OR m.attendees @> to_jsonb(ARRAY[public.get_my_staff_id()])
            OR EXISTS (
              SELECT 1
              FROM jsonb_array_elements(m.attendees) elem
              WHERE lower(coalesce(elem ->> 'email', '')) = public.get_my_email()
                 OR coalesce(elem ->> 'id', '') = public.get_my_staff_id()
                 OR coalesce(elem ->> 'staff_id', '') = public.get_my_staff_id()
            )
          )
        )
      )
  );
$$;

CREATE OR REPLACE FUNCTION public.can_manage_meeting(p_meeting_id UUID)
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.meetings m
    WHERE m.id = p_meeting_id
      AND (
        m.organizer_id = public.get_my_staff_id()
        OR (
          m.project_id IS NOT NULL
          AND public.is_project_owner(m.project_id)
        )
      )
  );
$$;

-- Restrict helper function execution to authenticated & service_role
REVOKE ALL ON FUNCTION public.get_my_email() FROM PUBLIC;
REVOKE ALL ON FUNCTION public.get_my_role() FROM PUBLIC;
REVOKE ALL ON FUNCTION public.get_my_staff_id() FROM PUBLIC;
REVOKE ALL ON FUNCTION public.is_project_owner(UUID) FROM PUBLIC;
REVOKE ALL ON FUNCTION public.has_assigned_task_in_project(UUID) FROM PUBLIC;
REVOKE ALL ON FUNCTION public.can_access_organization(UUID) FROM PUBLIC;
REVOKE ALL ON FUNCTION public.is_meeting_participant(UUID) FROM PUBLIC;
REVOKE ALL ON FUNCTION public.can_manage_meeting(UUID) FROM PUBLIC;

GRANT EXECUTE ON FUNCTION public.get_my_email() TO authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.get_my_role() TO authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.get_my_staff_id() TO authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.is_project_owner(UUID) TO authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.has_assigned_task_in_project(UUID) TO authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.can_access_organization(UUID) TO authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.is_meeting_participant(UUID) TO authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.can_manage_meeting(UUID) TO authenticated, service_role;

-- ------------------------------------------------------------------------------
-- 8. AUDIT LOGGING TRIGGER (writes to canonical public.audit_logs columns)
--    audit_logs(id, user_email, action, resource_type, resource_id, details)
-- ------------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.log_ecosystem_audit()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_actor TEXT;
  v_record_id TEXT;
  v_action TEXT;
  v_details JSONB;
BEGIN
  v_actor := coalesce(
    nullif(public.get_my_email(), ''),
    nullif(current_setting('app.actor_email', true), ''),
    'system'
  );

  IF TG_OP = 'DELETE' THEN
    v_record_id := OLD.id::text;
    v_action := upper(TG_TABLE_NAME) || '_DELETED';
    v_details := jsonb_build_object(
      'op', TG_OP,
      'old', to_jsonb(OLD)
    );
  ELSIF TG_OP = 'INSERT' THEN
    v_record_id := NEW.id::text;
    v_action := upper(TG_TABLE_NAME) || '_CREATED';
    v_details := jsonb_build_object(
      'op', TG_OP,
      'new', to_jsonb(NEW)
    );
  ELSE
    -- Skip noisy task updates when core operational fields didn't change
    IF TG_TABLE_NAME = 'tasks'
      AND OLD.status IS NOT DISTINCT FROM NEW.status
      AND OLD.assignee_id IS NOT DISTINCT FROM NEW.assignee_id
      AND OLD.priority IS NOT DISTINCT FROM NEW.priority
      AND OLD.meeting_decision_id IS NOT DISTINCT FROM NEW.meeting_decision_id
    THEN
      RETURN NEW;
    END IF;

    v_record_id := NEW.id::text;
    v_action := upper(TG_TABLE_NAME) || '_UPDATED';
    v_details := jsonb_build_object(
      'op', TG_OP,
      'old', to_jsonb(OLD),
      'new', to_jsonb(NEW)
    );
  END IF;

  INSERT INTO public.audit_logs (
    user_email,
    action,
    resource_type,
    resource_id,
    details
  )
  VALUES (
    v_actor,
    v_action,
    TG_TABLE_NAME,
    v_record_id,
    v_details
  );

  IF TG_OP = 'DELETE' THEN
    RETURN OLD;
  END IF;
  RETURN NEW;
END;
$$;

REVOKE ALL ON FUNCTION public.log_ecosystem_audit() FROM PUBLIC;

DROP TRIGGER IF EXISTS trg_audit_projects ON public.projects;
CREATE TRIGGER trg_audit_projects
  AFTER INSERT OR UPDATE OR DELETE ON public.projects
  FOR EACH ROW EXECUTE FUNCTION public.log_ecosystem_audit();

DROP TRIGGER IF EXISTS trg_audit_tasks ON public.tasks;
CREATE TRIGGER trg_audit_tasks
  AFTER INSERT OR UPDATE OR DELETE ON public.tasks
  FOR EACH ROW EXECUTE FUNCTION public.log_ecosystem_audit();

DROP TRIGGER IF EXISTS trg_audit_meetings ON public.meetings;
CREATE TRIGGER trg_audit_meetings
  AFTER INSERT OR UPDATE OR DELETE ON public.meetings
  FOR EACH ROW EXECUTE FUNCTION public.log_ecosystem_audit();

DROP TRIGGER IF EXISTS trg_audit_meeting_decisions ON public.meeting_decisions;
CREATE TRIGGER trg_audit_meeting_decisions
  AFTER INSERT OR UPDATE OR DELETE ON public.meeting_decisions
  FOR EACH ROW EXECUTE FUNCTION public.log_ecosystem_audit();

-- ------------------------------------------------------------------------------
-- 9. PUBLIC SHOWCASE VIEW (RLS-safe column projection for anonymous visitors)
--    Omits internal IDs: inquiry_id, organization_id, owner_id.
--    Intentionally runs with view-owner semantics so anon can read only public
--    showcase columns without receiving SELECT privileges on public.projects.
-- ------------------------------------------------------------------------------
CREATE OR REPLACE VIEW public.public_projects_showcase AS
SELECT
  p.id,
  p.title,
  p.pillar_slug,
  p.status,
  p.summary,
  p.outcomes_metrics,
  p.start_date,
  p.target_end_date,
  p.created_at
FROM public.projects p
WHERE p.is_public = true
  AND p.status IN ('planning', 'active', 'review', 'completed');

-- ------------------------------------------------------------------------------
-- 10. ENABLE ROW LEVEL SECURITY (RLS) ON ALL NEW TABLES
-- ------------------------------------------------------------------------------
ALTER TABLE public.organizations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.tasks ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.meetings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.meeting_decisions ENABLE ROW LEVEL SECURITY;

-- 10a. ORGANIZATIONS policies
DROP POLICY IF EXISTS "super_admin_full_organizations" ON public.organizations;
CREATE POLICY "super_admin_full_organizations"
  ON public.organizations
  FOR ALL
  TO authenticated
  USING (public.get_my_role() = 'super_admin')
  WITH CHECK (public.get_my_role() = 'super_admin');

DROP POLICY IF EXISTS "sector_manager_select_organizations" ON public.organizations;
CREATE POLICY "sector_manager_select_organizations"
  ON public.organizations
  FOR SELECT
  TO authenticated
  USING (
    public.get_my_role() = 'sector_manager'
    AND public.can_access_organization(id)
  );

DROP POLICY IF EXISTS "sector_manager_insert_organizations" ON public.organizations;
CREATE POLICY "sector_manager_insert_organizations"
  ON public.organizations
  FOR INSERT
  TO authenticated
  WITH CHECK (public.get_my_role() = 'sector_manager');

DROP POLICY IF EXISTS "sector_manager_update_organizations" ON public.organizations;
CREATE POLICY "sector_manager_update_organizations"
  ON public.organizations
  FOR UPDATE
  TO authenticated
  USING (
    public.get_my_role() = 'sector_manager'
    AND public.can_access_organization(id)
  )
  WITH CHECK (
    public.get_my_role() = 'sector_manager'
    AND public.can_access_organization(id)
  );

-- 10b. PROJECTS policies
DROP POLICY IF EXISTS "super_admin_full_projects" ON public.projects;
CREATE POLICY "super_admin_full_projects"
  ON public.projects
  FOR ALL
  TO authenticated
  USING (public.get_my_role() = 'super_admin')
  WITH CHECK (public.get_my_role() = 'super_admin');

DROP POLICY IF EXISTS "sector_manager_select_projects" ON public.projects;
CREATE POLICY "sector_manager_select_projects"
  ON public.projects
  FOR SELECT
  TO authenticated
  USING (
    public.get_my_role() = 'sector_manager'
    AND (
      owner_id = public.get_my_staff_id()
      OR public.has_assigned_task_in_project(id)
    )
  );

DROP POLICY IF EXISTS "sector_manager_insert_projects" ON public.projects;
CREATE POLICY "sector_manager_insert_projects"
  ON public.projects
  FOR INSERT
  TO authenticated
  WITH CHECK (
    public.get_my_role() = 'sector_manager'
    AND owner_id = public.get_my_staff_id()
  );

DROP POLICY IF EXISTS "sector_manager_update_projects" ON public.projects;
CREATE POLICY "sector_manager_update_projects"
  ON public.projects
  FOR UPDATE
  TO authenticated
  USING (
    public.get_my_role() = 'sector_manager'
    AND owner_id = public.get_my_staff_id()
  )
  WITH CHECK (
    public.get_my_role() = 'sector_manager'
    AND owner_id = public.get_my_staff_id()
  );

-- 10c. TASKS policies
DROP POLICY IF EXISTS "super_admin_full_tasks" ON public.tasks;
CREATE POLICY "super_admin_full_tasks"
  ON public.tasks
  FOR ALL
  TO authenticated
  USING (public.get_my_role() = 'super_admin')
  WITH CHECK (public.get_my_role() = 'super_admin');

DROP POLICY IF EXISTS "sector_manager_select_tasks" ON public.tasks;
CREATE POLICY "sector_manager_select_tasks"
  ON public.tasks
  FOR SELECT
  TO authenticated
  USING (
    public.get_my_role() = 'sector_manager'
    AND (
      assignee_id = public.get_my_staff_id()
      OR public.is_project_owner(project_id)
    )
  );

DROP POLICY IF EXISTS "sector_manager_insert_tasks" ON public.tasks;
CREATE POLICY "sector_manager_insert_tasks"
  ON public.tasks
  FOR INSERT
  TO authenticated
  WITH CHECK (
    public.get_my_role() = 'sector_manager'
    AND (
      public.is_project_owner(project_id)
      OR assignee_id = public.get_my_staff_id()
    )
  );

DROP POLICY IF EXISTS "sector_manager_update_tasks" ON public.tasks;
CREATE POLICY "sector_manager_update_tasks"
  ON public.tasks
  FOR UPDATE
  TO authenticated
  USING (
    public.get_my_role() = 'sector_manager'
    AND (
      assignee_id = public.get_my_staff_id()
      OR public.is_project_owner(project_id)
    )
  )
  WITH CHECK (
    public.get_my_role() = 'sector_manager'
    AND (
      assignee_id = public.get_my_staff_id()
      OR public.is_project_owner(project_id)
    )
  );

-- 10d. MEETINGS policies
DROP POLICY IF EXISTS "super_admin_full_meetings" ON public.meetings;
CREATE POLICY "super_admin_full_meetings"
  ON public.meetings
  FOR ALL
  TO authenticated
  USING (public.get_my_role() = 'super_admin')
  WITH CHECK (public.get_my_role() = 'super_admin');

DROP POLICY IF EXISTS "sector_manager_select_meetings" ON public.meetings;
CREATE POLICY "sector_manager_select_meetings"
  ON public.meetings
  FOR SELECT
  TO authenticated
  USING (
    public.get_my_role() = 'sector_manager'
    AND public.is_meeting_participant(id)
  );

DROP POLICY IF EXISTS "sector_manager_insert_meetings" ON public.meetings;
CREATE POLICY "sector_manager_insert_meetings"
  ON public.meetings
  FOR INSERT
  TO authenticated
  WITH CHECK (
    public.get_my_role() = 'sector_manager'
    AND (
      organizer_id = public.get_my_staff_id()
      OR (project_id IS NOT NULL AND public.is_project_owner(project_id))
    )
  );

DROP POLICY IF EXISTS "sector_manager_update_meetings" ON public.meetings;
CREATE POLICY "sector_manager_update_meetings"
  ON public.meetings
  FOR UPDATE
  TO authenticated
  USING (
    public.get_my_role() = 'sector_manager'
    AND public.can_manage_meeting(id)
  )
  WITH CHECK (
    public.get_my_role() = 'sector_manager'
    AND public.can_manage_meeting(id)
  );

-- 10e. MEETING_DECISIONS policies
DROP POLICY IF EXISTS "super_admin_full_meeting_decisions" ON public.meeting_decisions;
CREATE POLICY "super_admin_full_meeting_decisions"
  ON public.meeting_decisions
  FOR ALL
  TO authenticated
  USING (public.get_my_role() = 'super_admin')
  WITH CHECK (public.get_my_role() = 'super_admin');

DROP POLICY IF EXISTS "sector_manager_select_meeting_decisions" ON public.meeting_decisions;
CREATE POLICY "sector_manager_select_meeting_decisions"
  ON public.meeting_decisions
  FOR SELECT
  TO authenticated
  USING (
    public.get_my_role() = 'sector_manager'
    AND (
      owner_id = public.get_my_staff_id()
      OR public.is_meeting_participant(meeting_id)
    )
  );

DROP POLICY IF EXISTS "sector_manager_insert_meeting_decisions" ON public.meeting_decisions;
CREATE POLICY "sector_manager_insert_meeting_decisions"
  ON public.meeting_decisions
  FOR INSERT
  TO authenticated
  WITH CHECK (
    public.get_my_role() = 'sector_manager'
    AND public.can_manage_meeting(meeting_id)
  );

DROP POLICY IF EXISTS "sector_manager_update_meeting_decisions" ON public.meeting_decisions;
CREATE POLICY "sector_manager_update_meeting_decisions"
  ON public.meeting_decisions
  FOR UPDATE
  TO authenticated
  USING (
    public.get_my_role() = 'sector_manager'
    AND (
      owner_id = public.get_my_staff_id()
      OR public.can_manage_meeting(meeting_id)
    )
  )
  WITH CHECK (
    public.get_my_role() = 'sector_manager'
    AND (
      owner_id = public.get_my_staff_id()
      OR public.can_manage_meeting(meeting_id)
    )
  );

-- ------------------------------------------------------------------------------
-- 11. TABLE & VIEW PRIVILEGES (explicit grants matching fix_permissions.sql)
-- ------------------------------------------------------------------------------
GRANT USAGE ON SCHEMA public TO anon, authenticated, service_role;

GRANT ALL ON TABLE
  public.organizations,
  public.projects,
  public.tasks,
  public.meetings,
  public.meeting_decisions
TO service_role;

GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE
  public.organizations,
  public.projects,
  public.tasks,
  public.meetings,
  public.meeting_decisions
TO authenticated;

REVOKE ALL ON TABLE
  public.organizations,
  public.projects,
  public.tasks,
  public.meetings,
  public.meeting_decisions
FROM anon;

GRANT SELECT ON public.public_projects_showcase TO anon, authenticated, service_role;
