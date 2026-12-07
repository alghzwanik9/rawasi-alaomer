import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { SiteCmsConfigSchema } from "@/data/siteCms";
import {
  readSiteCmsConfig,
  resetSiteCmsConfig,
  writeSiteCmsConfig,
} from "@/lib/siteCmsStore";
import { getAuthenticatedStaffUser } from "@/lib/supabase/server";

export async function GET() {
  const config = readSiteCmsConfig();
  return NextResponse.json({
    success: true,
    config,
  });
}

export async function PATCH(req: NextRequest) {
  const staffUser = await getAuthenticatedStaffUser();
  if (!staffUser) {
    return NextResponse.json({ error: "غير مصرح لك بهذا الإجراء" }, { status: 401 });
  }

  const body = await req.json().catch(() => null);
  if (!body) {
    return NextResponse.json({ error: "بيانات غير صالحة" }, { status: 400 });
  }

  const parsed = SiteCmsConfigSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "تحقق من صحة الحقول المدخلة",
        details: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  const saved = writeSiteCmsConfig(parsed.data);
  revalidatePath("/");

  return NextResponse.json({
    success: true,
    config: saved,
  });
}

export async function POST(req: NextRequest) {
  const staffUser = await getAuthenticatedStaffUser();
  if (!staffUser) {
    return NextResponse.json({ error: "غير مصرح لك بهذا الإجراء" }, { status: 401 });
  }

  const body = await req.json().catch(() => null);
  if (body?.action === "reset") {
    const reset = resetSiteCmsConfig();
    revalidatePath("/");
    return NextResponse.json({
      success: true,
      config: reset,
    });
  }

  return NextResponse.json({ error: "إجراء غير مدعوم" }, { status: 400 });
}
