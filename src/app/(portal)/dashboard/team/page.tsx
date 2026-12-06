"use client";

import React, { useState, useEffect } from "react";
import { Users2, UserPlus, Sparkles, X } from "lucide-react";
import { SEEDED_TEAM_MEMBERS, TeamMember } from "@/data/portalSeed";
import {
  DEMO_USERS,
  RoleId,
  UserProfile,
  getCurrentUser,
  signInAsRole,
} from "@/data/portalAuth";
import { useRouter } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const INPUT_CLASS =
  "h-10 w-full rounded-xl border border-[#CBD5E1] bg-white px-3.5 text-sm text-[#163063] placeholder:text-[#475569]/60 focus-visible:border-[#2360A5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3488C4]/40";

const ROLE_CARDS = [
  {
    title: "المدير العام",
    code: "super_admin",
    desc: "صلاحيات شاملة لكافة خطوط الـ CRM، إدارة الأدوار، ومصادقة اللوائح.",
    badgeClass: "bg-[#2360A5]/10 text-[#2360A5] border-[#2360A5]/20",
  },
  {
    title: "مديرو القطاعات",
    code: "sector_manager",
    desc: "عزل الصلاحيات لمشاهدة ومتابعة طلبات قطاعهم المحدد وتقديم العروض.",
    badgeClass: "bg-[#2360A5]/10 text-[#2360A5] border-[#2360A5]/20",
  },
  {
    title: "محررو المعرفة",
    code: "marjea_editor",
    desc: "صانع الأدلة الإجرائية: صياغة المسودات وتحديث النماذج ورفعها للتدقيق.",
    badgeClass: "bg-[#47A3B8]/15 text-[#163063] border-[#47A3B8]/30",
  },
  {
    title: "مراجعو الحوكمة",
    code: "governance_reviewer",
    desc: "الرقابة والامتثال: فحص المسودات واعتماد النشر الرسمي بمرجع الجمعيات.",
    badgeClass: "bg-[#47A3B8]/15 text-[#163063] border-[#47A3B8]/30",
  },
];

export default function TeamPage() {
  const router = useRouter();
  const [members, setMembers] = useState<TeamMember[]>(SEEDED_TEAM_MEMBERS);
  const [currentUser, setCurrentUser] = useState<UserProfile>(
    DEMO_USERS.super_admin
  );
  const [showAddModal, setShowAddModal] = useState(false);
  const [newName, setNewName] = useState("");
  const [newEmail, setNewEmail] = useState("");
  const [newRole, setNewRole] = useState("sector_manager");
  const [newDept, setNewDept] = useState("المشاريع والتطوير");
  const [isSaving, setIsSaving] = useState(false);

  const fetchStaffMembers = async () => {
    try {
      const res = await fetch("/api/staff", { cache: "no-store" });
      const data = await res.json();
      if (data.success && Array.isArray(data.members)) {
        setMembers(data.members);
      }
    } catch (e) {
      console.error("Failed to fetch staff profiles:", e);
    }
  };

  useEffect(() => {
    const onRoleChange = () => {
      setCurrentUser(getCurrentUser());
      void fetchStaffMembers();
    };
    queueMicrotask(onRoleChange);
    window.addEventListener("rao-role-changed", onRoleChange);
    return () => window.removeEventListener("rao-role-changed", onRoleChange);
  }, []);

  const handleImpersonate = async (roleId: string) => {
    if (roleId in DEMO_USERS) {
      const res = await signInAsRole(roleId as RoleId);
      if (res.success && res.user) {
        setCurrentUser(res.user);
        router.refresh();
      }
    }
  };

  const handleAddMember = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName || !newEmail) return;
    setIsSaving(true);
    try {
      const res = await fetch("/api/staff", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: newName,
          email: newEmail,
          roleId: newRole,
          department: newDept,
        }),
      });
      const data = await res.json();
      if (res.ok && data.success && data.member) {
        setMembers((prev) => [...prev, data.member]);
        setShowAddModal(false);
        setNewName("");
        setNewEmail("");
      }
    } catch (err) {
      console.error("Failed to create staff member:", err);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[#E2ECF5] bg-white p-6 md:flex-row md:items-center">
        <div>
          <div className="mb-1 flex flex-wrap items-center gap-2.5">
            <h1 className="flex items-center gap-2 text-2xl font-bold text-[#163063]">
              <Users2 className="size-6 text-[#2360A5]" />
              <span>فريق العمل ومصفوفة الصلاحيات</span>
            </h1>
            <Badge
              variant="secondary"
              className="border border-[#2360A5]/20 bg-[#2360A5]/10 px-2.5 py-0.5 text-xs font-semibold text-[#2360A5]"
            >
              <span
                dir="ltr"
                className="inline-block whitespace-nowrap font-mono tabular-nums"
              >
                {members.length}
              </span>{" "}
              أعضاء
            </Badge>
          </div>
          <p className="text-sm text-[#475569]">
            إدارة صلاحيات الوصول المعتمدة لمديري القطاعات، صانعي المعرفة،
            ومراجعي الحوكمة.
          </p>
        </div>

        {currentUser.role === "super_admin" && (
          <Button
            type="button"
            size="lg"
            onClick={() => setShowAddModal(true)}
            className="w-fit bg-[#163063] text-white hover:bg-[#2360A5]"
          >
            <UserPlus className="size-4" />
            <span>إضافة عضو جديد</span>
          </Button>
        )}
      </div>

      {/* Role Summary Cards (gap-6, p-6) */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {ROLE_CARDS.map((card) => (
          <div
            key={card.code}
            className="rounded-2xl border border-[#E2ECF5] bg-white p-6"
          >
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <span className="text-sm font-semibold text-[#1E293B]">
                {card.title}
              </span>
              <Badge
                variant="secondary"
                className={cn(
                  "border px-2 py-0.5 font-mono text-[10px] font-semibold",
                  card.badgeClass
                )}
              >
                <span dir="ltr" className="inline-block whitespace-nowrap">
                  {card.code}
                </span>
              </Badge>
            </div>
            <p className="text-xs leading-relaxed text-[#475569]">{card.desc}</p>
          </div>
        ))}
      </div>

      {/* Team Members Table (h-12 rows, border-[#E2ECF5], hover:bg-[#F8FAFC]) */}
      <div className="overflow-hidden rounded-2xl border border-[#E2ECF5] bg-white">
        <div className="overflow-x-auto">
          <table className="w-full text-right text-sm">
            <thead className="border-b border-[#E2ECF5] bg-[#F8FAFC] text-xs font-semibold text-[#475569]">
              <tr className="h-12">
                <th className="px-4 py-3.5">العضو</th>
                <th className="px-4 py-3.5">البريد المؤسسي</th>
                <th className="px-4 py-3.5">الدور والصلاحية</th>
                <th className="px-4 py-3.5">القسم</th>
                <th className="px-4 py-3.5">نطاق الوصول المعتمد</th>
                <th className="px-4 py-3.5">الحالة</th>
                <th className="px-4 py-3.5 text-center">التبديل الفوري</th>
              </tr>
            </thead>
            <tbody>
              {members.map((m) => {
                const isCurrent = currentUser.email === m.email;
                return (
                  <tr
                    key={m.id}
                    className={cn(
                      "h-12 border-b border-[#E2ECF5] transition-colors last:border-b-0",
                      isCurrent ? "bg-[#2360A5]/5" : "hover:bg-[#F8FAFC]"
                    )}
                  >
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-3">
                        <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#163063] text-xs font-semibold text-white">
                          {m.name.split(" ")[0][0]}
                        </div>
                        <div>
                          <p className="text-xs font-semibold text-[#1E293B]">
                            {m.name}
                          </p>
                          <span className="text-[11px] text-[#475569]">
                            {m.lastLogin}
                          </span>
                        </div>
                      </div>
                    </td>

                    <td className="px-4 py-3.5">
                      <span
                        dir="ltr"
                        className="inline-block whitespace-nowrap font-mono text-xs text-[#475569]"
                      >
                        {m.email}
                      </span>
                    </td>

                    <td className="px-4 py-3.5">
                      <span className="block text-xs font-semibold text-[#1E293B]">
                        {m.role}
                      </span>
                      <span
                        dir="ltr"
                        className="inline-block whitespace-nowrap font-mono text-[11px] text-[#2360A5]"
                      >
                        {m.roleId}
                      </span>
                    </td>

                    <td className="px-4 py-3.5 text-xs text-[#475569]">
                      {m.department}
                    </td>

                    <td className="max-w-[240px] px-4 py-3.5 text-xs leading-relaxed text-[#475569]">
                      {m.accessScope}
                    </td>

                    <td className="px-4 py-3.5">
                      <Badge
                        variant="secondary"
                        className="gap-1.5 border border-emerald-500/20 bg-emerald-500/10 px-2.5 py-0.5 text-xs font-medium text-emerald-700"
                      >
                        <span className="size-1.5 rounded-full bg-emerald-500" />
                        <span>{m.status}</span>
                      </Badge>
                    </td>

                    <td className="px-4 py-3.5 text-center">
                      {isCurrent ? (
                        <Badge
                          variant="secondary"
                          className="border border-[#2360A5]/20 bg-[#2360A5]/10 px-2.5 py-0.5 text-xs font-semibold text-[#2360A5]"
                        >
                          الدور النشط
                        </Badge>
                      ) : (
                        <button
                          type="button"
                          onClick={() => handleImpersonate(m.roleId)}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2ECF5] bg-[#F8FAFC] px-3 py-1.5 text-xs font-medium text-[#2360A5] transition-colors hover:border-[#2360A5] hover:bg-[#2360A5] hover:text-white"
                        >
                          <Sparkles className="size-3.5" />
                          <span>اختبار الدور</span>
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Member Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0E1D2B]/40 p-4 backdrop-blur-[1px]">
          <div className="w-full max-w-md overflow-hidden rounded-2xl border border-[#E2ECF5] bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-[#E2ECF5] bg-[#163063] px-6 py-4 text-white">
              <h3 className="text-sm font-semibold">
                إضافة عضو جديد لمنظومة العمل
              </h3>
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                aria-label="إغلاق"
                className="text-white/80 hover:text-white"
              >
                <X className="size-5" />
              </button>
            </div>

            <form
              onSubmit={handleAddMember}
              className="space-y-4 p-6 text-xs"
            >
              <div>
                <label className="mb-1.5 block font-semibold text-[#163063]">
                  الاسم الكامل
                </label>
                <input
                  type="text"
                  required
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder="مثال: أ. أحمد السبيعي"
                  className={INPUT_CLASS}
                />
              </div>

              <div>
                <label className="mb-1.5 block font-semibold text-[#163063]">
                  البريد الإلكتروني المهني
                </label>
                <input
                  type="email"
                  dir="ltr"
                  required
                  value={newEmail}
                  onChange={(e) => setNewEmail(e.target.value)}
                  placeholder="name@rawasialomar.sa"
                  className={cn(INPUT_CLASS, "font-mono text-right")}
                />
              </div>

              <div>
                <label className="mb-1.5 block font-semibold text-[#163063]">
                  الدور والصلاحيات
                </label>
                <select
                  value={newRole}
                  onChange={(e) => setNewRole(e.target.value)}
                  className={INPUT_CLASS}
                >
                  <option value="sector_manager">مدير قطاع / مبيعات</option>
                  <option value="marjea_editor">محرر المعرفة (Maker)</option>
                  <option value="governance_reviewer">
                    مراجع الحوكمة (Checker)
                  </option>
                  <option value="super_admin">
                    المدير العام (صلاحيات كاملة)
                  </option>
                </select>
              </div>

              <div>
                <label className="mb-1.5 block font-semibold text-[#163063]">
                  القسم التابع له
                </label>
                <input
                  type="text"
                  value={newDept}
                  onChange={(e) => setNewDept(e.target.value)}
                  className={INPUT_CLASS}
                />
              </div>

              <div className="flex items-center justify-end gap-2 border-t border-[#E2ECF5] pt-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setShowAddModal(false)}
                >
                  إلغاء
                </Button>
                <Button
                  type="submit"
                  disabled={isSaving}
                  className="bg-[#163063] text-white hover:bg-[#2360A5]"
                >
                  {isSaving ? "جاري الحفظ..." : "حفظ وتفعيل العضو"}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
