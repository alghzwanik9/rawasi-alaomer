import crypto from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import {
  getAuthenticatedStaffUser,
  getSupabaseAdminClient,
} from "@/lib/supabase/server";

const BUCKET_NAME = "project-media";
const MAX_FILE_BYTES = 5 * 1024 * 1024; // 5 MB

const ALLOWED_TYPES: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
};

export async function POST(req: NextRequest) {
  const staffUser = await getAuthenticatedStaffUser();
  if (!staffUser) {
    return NextResponse.json(
      { success: false, error: "غير مصرح. يرجى تسجيل الدخول." },
      { status: 401 }
    );
  }

  if (staffUser.role !== "super_admin") {
    return NextResponse.json(
      {
        success: false,
        error: "رفع صور المشاريع للواجهة العامة محصور بصلاحية المدير العام فقط.",
      },
      { status: 403 }
    );
  }

  const supabase = getSupabaseAdminClient();
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  if (!supabase || !supabaseUrl) {
    return NextResponse.json(
      { success: false, error: "إعدادات تخزين Supabase غير مهيأة." },
      { status: 503 }
    );
  }

  const formData = await req.formData().catch(() => null);
  const file = formData?.get("file");
  if (!(file instanceof File)) {
    return NextResponse.json(
      { success: false, error: "يرجى اختيار ملف صورة صالح." },
      { status: 400 }
    );
  }

  const ext = ALLOWED_TYPES[file.type];
  if (!ext) {
    return NextResponse.json(
      {
        success: false,
        error: "صيغة الصورة غير مدعومة. الصيغ المسموحة: JPG أو PNG أو WebP.",
      },
      { status: 400 }
    );
  }

  if (file.size === 0 || file.size > MAX_FILE_BYTES) {
    return NextResponse.json(
      {
        success: false,
        error: "حجم الصورة يجب أن يكون أقل من 5 ميجابايت.",
      },
      { status: 400 }
    );
  }

  const filename = `projects/${Date.now()}-${crypto.randomUUID()}.${ext}`;
  const buffer = Buffer.from(await file.arrayBuffer());

  const { error: uploadErr } = await supabase.storage
    .from(BUCKET_NAME)
    .upload(filename, buffer, {
      contentType: file.type,
      cacheControl: "31536000",
      upsert: false,
    });

  if (uploadErr) {
    return NextResponse.json(
      { success: false, error: `تعذر رفع الصورة: ${uploadErr.message}` },
      { status: 502 }
    );
  }

  const publicUrl = `${supabaseUrl}/storage/v1/object/public/${BUCKET_NAME}/${filename}`;
  return NextResponse.json({ success: true, url: publicUrl }, { status: 201 });
}
