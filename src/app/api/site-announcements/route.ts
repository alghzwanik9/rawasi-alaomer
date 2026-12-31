import { NextRequest, NextResponse } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";
import {
  CreateAnnouncementSchema,
  UpdateAnnouncementSchema,
  mapAnnouncementRow,
} from "@/lib/siteAnnouncements";
import {
  fieldErrorsFromZod,
  isValidUuid,
  writeAuditLog,
} from "@/lib/ecosystem/server";
import {
  getAuthenticatedStaffUser,
  getSupabaseAdminClient,
} from "@/lib/supabase/server";

async function requireSuperAdmin() {
  const staffUser = await getAuthenticatedStaffUser();
  if (!staffUser) {
    return {
      ok: false as const,
      response: NextResponse.json(
        { success: false, error: "غير مصرح. يرجى تسجيل الدخول." },
        { status: 401 }
      ),
    };
  }
  if (staffUser.role !== "super_admin") {
    return {
      ok: false as const,
      response: NextResponse.json(
        {
          success: false,
          error: "إدارة الإعلانات والواجهة العامة محصورة بصلاحية المدير العام فقط.",
        },
        { status: 403 }
      ),
    };
  }
  const supabase = getSupabaseAdminClient();
  if (!supabase) {
    return {
      ok: false as const,
      response: NextResponse.json(
        { success: false, error: "اتصال Supabase غير مهيأ." },
        { status: 503 }
      ),
    };
  }
  return { ok: true as const, staffUser, supabase };
}

function invalidateAnnouncements() {
  revalidateTag("site-announcements", { expire: 0 });
  revalidatePath("/", "layout");
}

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const scope = searchParams.get("scope");

  if (scope === "admin") {
    const auth = await requireSuperAdmin();
    if (!auth.ok) return auth.response;

    const { data, error } = await auth.supabase
      .from("site_announcements")
      .select("*")
      .order("display_order", { ascending: true })
      .order("created_at", { ascending: false });

    if (error) {
      return NextResponse.json(
        { success: false, error: "تعذر جلب الإعلانات." },
        { status: 502 }
      );
    }

    return NextResponse.json({
      success: true,
      announcements: (data ?? []).map((r) =>
        mapAnnouncementRow(r as Record<string, unknown>)
      ),
    });
  }

  const supabase = getSupabaseAdminClient();
  if (!supabase) {
    return NextResponse.json({ success: true, announcements: [] });
  }

  const { data, error } = await supabase
    .from("site_announcements")
    .select("*")
    .eq("is_active", true)
    .order("display_order", { ascending: true })
    .order("created_at", { ascending: false })
    .limit(3);

  if (error) {
    return NextResponse.json({ success: true, announcements: [] });
  }

  return NextResponse.json({
    success: true,
    announcements: (data ?? []).map((r) =>
      mapAnnouncementRow(r as Record<string, unknown>)
    ),
  });
}

export async function POST(req: NextRequest) {
  const auth = await requireSuperAdmin();
  if (!auth.ok) return auth.response;
  const { staffUser, supabase } = auth;

  const body = await req.json().catch(() => null);
  const parsed = CreateAnnouncementSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        success: false,
        error: "الرجاء التحقق من بيانات الإعلان.",
        fields: fieldErrorsFromZod(parsed.error.issues),
      },
      { status: 400 }
    );
  }

  const input = parsed.data;
  const { data, error } = await supabase
    .from("site_announcements")
    .insert({
      title: input.title,
      message: input.message,
      badge_label: input.badgeLabel || "إعلان",
      cta_label: input.ctaLabel ?? null,
      cta_url: input.ctaUrl ?? null,
      tone: input.tone,
      is_active: input.isActive,
      display_order: input.displayOrder,
      created_by: staffUser.email,
    })
    .select("*")
    .single();

  if (error) {
    return NextResponse.json(
      { success: false, error: `تعذر إضافة الإعلان: ${error.message}` },
      { status: 502 }
    );
  }

  await writeAuditLog(
    supabase,
    staffUser.email,
    "ANNOUNCEMENT_CREATED",
    "site_announcements",
    String(data.id),
    { title: input.title, is_active: input.isActive, actor: staffUser.name }
  );

  invalidateAnnouncements();
  return NextResponse.json(
    {
      success: true,
      announcement: mapAnnouncementRow(data as Record<string, unknown>),
    },
    { status: 201 }
  );
}

export async function PATCH(req: NextRequest) {
  const auth = await requireSuperAdmin();
  if (!auth.ok) return auth.response;
  const { staffUser, supabase } = auth;

  const body = await req.json().catch(() => null);
  const parsed = UpdateAnnouncementSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        success: false,
        error: "الرجاء التحقق من بيانات تحديث الإعلان.",
        fields: fieldErrorsFromZod(parsed.error.issues),
      },
      { status: 400 }
    );
  }

  const input = parsed.data;
  const updates: Record<string, unknown> = {
    updated_at: new Date().toISOString(),
  };
  if (input.title !== undefined) updates.title = input.title;
  if (input.message !== undefined) updates.message = input.message;
  if (input.badgeLabel !== undefined) updates.badge_label = input.badgeLabel;
  if (input.ctaLabel !== undefined) updates.cta_label = input.ctaLabel;
  if (input.ctaUrl !== undefined) updates.cta_url = input.ctaUrl;
  if (input.tone !== undefined) updates.tone = input.tone;
  if (input.isActive !== undefined) updates.is_active = input.isActive;
  if (input.displayOrder !== undefined) {
    updates.display_order = input.displayOrder;
  }

  const { data, error } = await supabase
    .from("site_announcements")
    .update(updates)
    .eq("id", input.id)
    .select("*")
    .maybeSingle();

  if (error) {
    return NextResponse.json(
      { success: false, error: `تعذر تحديث الإعلان: ${error.message}` },
      { status: 502 }
    );
  }
  if (!data) {
    return NextResponse.json(
      { success: false, error: "لم يتم العثور على الإعلان." },
      { status: 404 }
    );
  }

  await writeAuditLog(
    supabase,
    staffUser.email,
    "ANNOUNCEMENT_UPDATED",
    "site_announcements",
    input.id,
    { updates, actor: staffUser.name }
  );

  invalidateAnnouncements();
  return NextResponse.json({
    success: true,
    announcement: mapAnnouncementRow(data as Record<string, unknown>),
  });
}

export async function DELETE(req: NextRequest) {
  const auth = await requireSuperAdmin();
  if (!auth.ok) return auth.response;
  const { staffUser, supabase } = auth;

  const { searchParams } = new URL(req.url);
  const id = (searchParams.get("id") || "").trim();
  if (!isValidUuid(id)) {
    return NextResponse.json(
      { success: false, error: "معرف الإعلان غير صالح." },
      { status: 400 }
    );
  }

  const { error } = await supabase
    .from("site_announcements")
    .delete()
    .eq("id", id);

  if (error) {
    return NextResponse.json(
      { success: false, error: `تعذر حذف الإعلان: ${error.message}` },
      { status: 502 }
    );
  }

  await writeAuditLog(
    supabase,
    staffUser.email,
    "ANNOUNCEMENT_DELETED",
    "site_announcements",
    id,
    { actor: staffUser.name }
  );

  invalidateAnnouncements();
  return NextResponse.json({ success: true, deletedId: id });
}
