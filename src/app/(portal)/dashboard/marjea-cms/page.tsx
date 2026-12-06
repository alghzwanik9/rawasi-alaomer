"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  BookOpenCheck,
  Plus,
  CheckCircle2,
  Clock,
  FileEdit,
  ExternalLink,
  Scale,
  Search,
  RefreshCw,
  RotateCcw,
  X,
} from "lucide-react";
import { SEEDED_CMS_ITEMS, MarjeaCmsItem } from "@/data/portalSeed";
import { DEMO_USERS, getCurrentUser, UserProfile } from "@/data/portalAuth";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const INPUT_CLASS =
  "h-10 w-full rounded-xl border border-[#CBD5E1] bg-white px-3.5 text-sm text-[#163063] placeholder:text-[#475569]/60 focus-visible:border-[#2360A5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3488C4]/40";

export default function MarjeaCmsPage() {
  const [items, setItems] = useState<MarjeaCmsItem[]>(SEEDED_CMS_ITEMS);
  const [isLoading, setIsLoading] = useState(true);
  const [isMutating, setIsMutating] = useState(false);
  const [currentUser, setCurrentUser] = useState<UserProfile>(
    DEMO_USERS.super_admin
  );
  const [statusFilter, setStatusFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [successToast, setSuccessToast] = useState("");
  const [showNewModal, setShowNewModal] = useState(false);
  const [newCode, setNewCode] = useState("");
  const [newTitle, setNewTitle] = useState("");
  const [newCategory, setNewCategory] = useState("الحوكمة واللوائح");
  const [newCategoryId, setNewCategoryId] = useState("governance");
  const [newNotes, setNewNotes] = useState("");

  const showToast = (msg: string) => {
    setSuccessToast(msg);
    setTimeout(() => setSuccessToast(""), 3500);
  };

  const fetchCmsItems = async () => {
    setIsLoading(true);
    try {
      const res = await fetch("/api/marjea", { cache: "no-store" });
      const data = await res.json();
      if (data.success && Array.isArray(data.items)) {
        setItems(data.items);
      }
    } catch (e) {
      console.error("Failed to fetch Marjea CMS items:", e);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    const onRoleChange = () => {
      setCurrentUser(getCurrentUser());
      void fetchCmsItems();
    };
    queueMicrotask(onRoleChange);
    window.addEventListener("rao-role-changed", onRoleChange);
    return () => window.removeEventListener("rao-role-changed", onRoleChange);
  }, []);

  const handleWorkflowAction = async (
    itemId: string,
    action: "submit_for_review" | "approve_publish" | "return_to_draft"
  ) => {
    setIsMutating(true);
    try {
      const res = await fetch("/api/marjea", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: itemId, action }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        showToast(data.error || "تعذر تنفيذ الإجراء في قاعدة البيانات.");
        return;
      }

      setItems((prev) =>
        prev.map((item) => (item.id === itemId ? data.item : item))
      );

      if (action === "submit_for_review") {
        showToast("تم رفع المسودة لمراجع الحوكمة (Checker) بنجاح.");
      } else if (action === "approve_publish") {
        showToast("تم اعتماد ونشر الإجراء في مرجع الجمعيات رسمياً!");
      } else {
        showToast("تمت إعادة الدليل إلى حالة المسودة.");
      }
    } catch (e) {
      console.error("Workflow action failed:", e);
      showToast("حدث خطأ أثناء الاتصال بالخادم.");
    } finally {
      setIsMutating(false);
    }
  };

  const handleCreateDraft = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    setIsMutating(true);
    try {
      const res = await fetch("/api/marjea", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          code:
            newCode.trim() || `GOV-DRF-${Math.floor(10 + Math.random() * 89)}`,
          title: newTitle.trim(),
          category: newCategory,
          categoryId: newCategoryId,
          notes: newNotes.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        showToast(data.error || "تعذر إنشاء المسودة.");
        return;
      }

      setItems((prev) => [data.item, ...prev]);
      setShowNewModal(false);
      setNewCode("");
      setNewTitle("");
      setNewNotes("");
      showToast("تم إنشاء مسودة الدليل وحفظها بنجاح!");
    } catch (e) {
      console.error("Failed to create draft:", e);
    } finally {
      setIsMutating(false);
    }
  };

  const filteredItems = items.filter((item) => {
    if (statusFilter !== "all" && item.status !== statusFilter) {
      return false;
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      return (
        item.code.toLowerCase().includes(q) ||
        item.title.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "published":
        return (
          <Badge
            variant="secondary"
            className="gap-1.5 border border-emerald-500/20 bg-emerald-500/10 px-2.5 py-0.5 text-xs font-medium text-emerald-700"
          >
            <CheckCircle2 className="size-3.5" />
            <span>منشور معتمد</span>
          </Badge>
        );
      case "in_review":
        return (
          <Badge
            variant="secondary"
            className="gap-1.5 border border-[#2360A5]/20 bg-[#2360A5]/10 px-2.5 py-0.5 text-xs font-medium text-[#2360A5]"
          >
            <Clock className="size-3.5" />
            <span>قيد المراجعة</span>
          </Badge>
        );
      case "draft":
        return (
          <Badge
            variant="secondary"
            className="gap-1.5 border border-amber-500/20 bg-amber-500/10 px-2.5 py-0.5 text-xs font-medium text-amber-700"
          >
            <FileEdit className="size-3.5" />
            <span>مسودة تحرير</span>
          </Badge>
        );
      default:
        return null;
    }
  };

  const isChecker =
    currentUser.role === "governance_reviewer" ||
    currentUser.role === "super_admin";
  const isMaker =
    currentUser.role === "marjea_editor" || currentUser.role === "super_admin";

  return (
    <div className="space-y-6">
      {/* Toast Notification */}
      {successToast && (
        <div
          role="status"
          className="flex items-center gap-2.5 rounded-xl border border-emerald-500/20 bg-emerald-500/10 px-4 py-3 text-sm font-medium text-emerald-800"
        >
          <CheckCircle2 className="size-4 shrink-0 text-emerald-600" />
          <span>{successToast}</span>
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[#E2ECF5] bg-white p-6 md:flex-row md:items-center">
        <div>
          <div className="mb-1 flex flex-wrap items-center gap-2.5">
            <h1 className="flex items-center gap-2 text-2xl font-bold text-[#163063]">
              <BookOpenCheck className="size-6 text-[#47A3B8]" />
              <span>حوكمة وإدارة محتوى مرجع الجمعيات</span>
            </h1>
            <Badge
              variant="secondary"
              className="border border-[#2360A5]/20 bg-[#2360A5]/10 px-2.5 py-0.5 text-xs font-semibold text-[#2360A5]"
            >
              <span
                dir="ltr"
                className="inline-block whitespace-nowrap font-mono tabular-nums"
              >
                {items.length}
              </span>{" "}
              إجراء
            </Badge>
          </div>
          <p className="text-sm text-[#475569]">
            نظام الاعتماد المزدوج{" "}
            <span dir="ltr" className="inline-block whitespace-nowrap">
              (Maker-Checker)
            </span>{" "}
            للأدلة الإجرائية والنماذج.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Button
            type="button"
            variant="outline"
            size="default"
            onClick={fetchCmsItems}
            className="border-[#CBD5E1] bg-white text-[#163063] hover:bg-[#F2F8FC]"
          >
            <RefreshCw className={cn("size-4", isLoading && "animate-spin")} />
            <span>مزامنة</span>
          </Button>

          {isMaker && (
            <Button
              type="button"
              size="default"
              onClick={() => setShowNewModal(true)}
              className="bg-[#163063] text-white hover:bg-[#2360A5]"
            >
              <Plus className="size-4" />
              <span>مسودة دليل جديد</span>
            </Button>
          )}

          <Button
            asChild
            variant="outline"
            size="default"
            className="border-[#CBD5E1] bg-white text-[#163063] hover:bg-[#F2F8FC]"
          >
            <Link href="/marjea" target="_blank">
              <span>معاينة المرجع</span>
              <ExternalLink className="size-3.5" />
            </Link>
          </Button>
        </div>
      </div>

      {/* Maker-Checker Role Banner */}
      <div className="flex flex-col items-start justify-between gap-3 rounded-2xl border border-[#47A3B8]/30 bg-[#47A3B8]/10 p-4 text-xs leading-relaxed text-[#163063] sm:flex-row sm:items-center">
        <div className="flex items-start gap-2.5">
          <Scale className="mt-0.5 size-4 shrink-0 text-[#2360A5]" />
          <div>
            <span className="font-semibold">صلاحيتك في نظام الاعتماد:</span>{" "}
            {currentUser.role === "marjea_editor" ? (
              <span>
                أنت <strong>صانع المعرفة (Maker)</strong>: يمكنك إنشاء مسودات
                جديدة ورفعها للمراجعة دون النشر المباشر.
              </span>
            ) : currentUser.role === "governance_reviewer" ? (
              <span>
                أنت <strong>مراجع الحوكمة (Checker)</strong>: تملك صلاحية تدقيق
                المسودات واعتماد نشرها للجمهور.
              </span>
            ) : currentUser.role === "super_admin" ? (
              <span>
                أنت <strong>المدير العام</strong>: تملك صلاحية التحرير والاعتماد
                المزدوج الفوري.
              </span>
            ) : (
              <span>
                أنت <strong>مدير قطاع</strong>: صلاحية اطلاع على الأدلة
                المنشورة.
              </span>
            )}
          </div>
        </div>

        <Badge
          variant="secondary"
          className="shrink-0 border border-[#E2ECF5] bg-white px-2.5 py-0.5 text-xs font-medium text-[#163063]"
        >
          {currentUser.roleTitle}
        </Badge>
      </div>

      {/* Search & Status Filter */}
      <div className="flex flex-col items-center justify-between gap-4 rounded-2xl border border-[#E2ECF5] bg-white p-4 md:flex-row">
        <div className="relative w-full md:w-96">
          <Search className="pointer-events-none absolute top-1/2 right-3.5 size-4 -translate-y-1/2 text-[#475569]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="ابحث برمز الإجراء (GOV-...) أو العنوان أو التصنيف..."
            className="h-10 w-full rounded-xl border border-[#CBD5E1] bg-white pr-10 pl-3.5 text-xs text-[#163063] placeholder:text-[#475569]/60 focus-visible:border-[#2360A5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3488C4]/40"
          />
        </div>

        <div className="flex w-full items-center gap-2 overflow-x-auto pb-1 md:w-auto md:pb-0">
          {[
            { id: "all", label: "كافة الحالات" },
            { id: "published", label: "منشور معتمد" },
            { id: "in_review", label: "قيد المراجعة" },
            { id: "draft", label: "مسودات تحرير" },
          ].map((st) => (
            <button
              type="button"
              key={st.id}
              onClick={() => setStatusFilter(st.id)}
              className={cn(
                "shrink-0 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors",
                statusFilter === st.id
                  ? "bg-[#163063] text-white"
                  : "border border-[#E2ECF5] bg-[#F8FAFC] text-[#475569] hover:bg-[#F2F8FC] hover:text-[#163063]"
              )}
            >
              {st.label}
            </button>
          ))}
        </div>
      </div>

      {/* Procedures Table (h-12 rows, border-[#E2ECF5], hover:bg-[#F8FAFC]) */}
      <div className="overflow-hidden rounded-2xl border border-[#E2ECF5] bg-white">
        <div className="overflow-x-auto">
          <table className="w-full text-right text-sm">
            <thead className="border-b border-[#E2ECF5] bg-[#F8FAFC] text-xs font-semibold text-[#475569]">
              <tr className="h-12">
                <th className="px-4 py-3.5">رمز الإجراء</th>
                <th className="px-4 py-3.5">عنوان الإجراء</th>
                <th className="px-4 py-3.5">التصنيف</th>
                <th className="px-4 py-3.5">الحالة والاعتماد</th>
                <th className="px-4 py-3.5">المحرر</th>
                <th className="px-4 py-3.5">المراجع</th>
                <th className="px-4 py-3.5">آخر تحديث</th>
                <th className="px-4 py-3.5 text-center">إجراءات</th>
              </tr>
            </thead>
            <tbody>
              {filteredItems.map((item) => (
                <tr
                  key={item.id}
                  className="h-12 border-b border-[#E2ECF5] transition-colors last:border-b-0 hover:bg-[#F8FAFC]"
                >
                  <td className="px-4 py-3.5">
                    <span
                      dir="ltr"
                      className="inline-block whitespace-nowrap font-mono text-xs font-semibold text-[#163063]"
                    >
                      {item.code}
                    </span>
                  </td>
                  <td className="max-w-[260px] px-4 py-3.5">
                    <p className="text-xs font-semibold leading-snug text-[#1E293B]">
                      {item.title}
                    </p>
                    {item.notes && (
                      <p className="mt-0.5 line-clamp-1 text-[11px] text-[#475569]">
                        {item.notes}
                      </p>
                    )}
                  </td>
                  <td className="px-4 py-3.5 text-xs text-[#475569]">
                    {item.category}
                  </td>
                  <td className="px-4 py-3.5">{getStatusBadge(item.status)}</td>
                  <td className="px-4 py-3.5 text-xs font-medium text-[#1E293B]">
                    {item.makerName}
                  </td>
                  <td className="px-4 py-3.5 text-xs text-[#475569]">
                    {item.checkerName || "بانتظار المراجعة"}
                  </td>
                  <td className="px-4 py-3.5">
                    <span
                      dir="ltr"
                      className="inline-block whitespace-nowrap font-mono text-xs text-[#475569]"
                    >
                      {item.lastModified}
                    </span>
                  </td>
                  <td className="px-4 py-3.5 text-center">
                    <div className="flex items-center justify-center gap-1.5">
                      {item.status === "draft" && isMaker && (
                        <button
                          type="button"
                          disabled={isMutating}
                          onClick={() =>
                            handleWorkflowAction(item.id, "submit_for_review")
                          }
                          className="rounded-lg border border-[#2360A5]/20 bg-[#2360A5]/10 px-2.5 py-1.5 text-xs font-semibold text-[#2360A5] transition-colors hover:bg-[#2360A5] hover:text-white disabled:opacity-50"
                        >
                          رفع للمراجعة
                        </button>
                      )}

                      {item.status === "in_review" && isChecker && (
                        <>
                          <button
                            type="button"
                            disabled={isMutating}
                            onClick={() =>
                              handleWorkflowAction(item.id, "approve_publish")
                            }
                            className="rounded-lg border border-emerald-500/20 bg-emerald-500/10 px-2.5 py-1.5 text-xs font-semibold text-emerald-700 transition-colors hover:bg-emerald-600 hover:text-white disabled:opacity-50"
                          >
                            اعتماد ونشر
                          </button>
                          <button
                            type="button"
                            disabled={isMutating}
                            onClick={() =>
                              handleWorkflowAction(item.id, "return_to_draft")
                            }
                            title="إعادة للمحرر"
                            aria-label="إعادة للمحرر"
                            className="rounded-lg border border-amber-500/20 bg-amber-500/10 p-1.5 text-amber-700 transition-colors hover:bg-amber-500/20"
                          >
                            <RotateCcw className="size-3.5" />
                          </button>
                        </>
                      )}

                      <Link
                        href="/marjea"
                        target="_blank"
                        title="معاينة في الموقع"
                        aria-label="معاينة في الموقع"
                        className="rounded-lg p-1.5 text-[#475569] transition-colors hover:bg-[#F2F8FC] hover:text-[#163063]"
                      >
                        <ExternalLink className="size-4" />
                      </Link>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Create New Draft Modal */}
      {showNewModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0E1D2B]/40 p-4 backdrop-blur-[1px]">
          <div className="w-full max-w-md overflow-hidden rounded-2xl border border-[#E2ECF5] bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-[#E2ECF5] bg-[#163063] px-6 py-4 text-white">
              <h3 className="text-sm font-semibold">
                إنشاء مسودة دليل إجرائي جديد
              </h3>
              <button
                type="button"
                onClick={() => setShowNewModal(false)}
                aria-label="إغلاق"
                className="text-white/80 hover:text-white"
              >
                <X className="size-5" />
              </button>
            </div>

            <form
              onSubmit={handleCreateDraft}
              className="space-y-4 p-6 text-xs"
            >
              <div>
                <label className="mb-1.5 block font-semibold text-[#163063]">
                  رمز الإجراء (اختياري)
                </label>
                <input
                  type="text"
                  dir="ltr"
                  value={newCode}
                  onChange={(e) => setNewCode(e.target.value)}
                  placeholder="GOV-NEW-08"
                  className={cn(INPUT_CLASS, "font-mono text-right")}
                />
              </div>

              <div>
                <label className="mb-1.5 block font-semibold text-[#163063]">
                  عنوان الدليل الإجرائي
                </label>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="مثال: ضوابط التعاقد مع المكاتب المحاسبية المعتمدة"
                  className={INPUT_CLASS}
                />
              </div>

              <div>
                <label className="mb-1.5 block font-semibold text-[#163063]">
                  التصنيف المعرفي
                </label>
                <select
                  value={newCategoryId}
                  onChange={(e) => {
                    const id = e.target.value;
                    setNewCategoryId(id);
                    const map: Record<string, string> = {
                      governance: "الحوكمة واللوائح",
                      licensing: "التأسيس والتراخيص",
                      finance: "المالية والمصارف",
                      fundraising: "جمع التبرعات وتنمية الموارد",
                      digital: "المنصات الحكومية والرقمية",
                      awqaf: "الأوقاف والوصايا",
                    };
                    setNewCategory(map[id] || "الحوكمة واللوائح");
                  }}
                  className={INPUT_CLASS}
                >
                  <option value="governance">الحوكمة واللوائح</option>
                  <option value="licensing">التأسيس والتراخيص</option>
                  <option value="finance">المالية والمصارف</option>
                  <option value="fundraising">
                    جمع التبرعات وتنمية الموارد
                  </option>
                  <option value="digital">المنصات الحكومية والرقمية</option>
                  <option value="awqaf">الأوقاف والوصايا</option>
                </select>
              </div>

              <div>
                <label className="mb-1.5 block font-semibold text-[#163063]">
                  ملخص وملاحظات التحرير
                </label>
                <textarea
                  rows={2}
                  value={newNotes}
                  onChange={(e) => setNewNotes(e.target.value)}
                  placeholder="نبذة مختصرة عن الإجراء والمرجعية النظامية..."
                  className="w-full rounded-xl border border-[#CBD5E1] bg-white p-3 text-sm text-[#163063] focus-visible:border-[#2360A5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3488C4]/40"
                />
              </div>

              <div className="flex items-center justify-end gap-2 border-t border-[#E2ECF5] pt-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setShowNewModal(false)}
                >
                  إلغاء
                </Button>
                <Button
                  type="submit"
                  disabled={isMutating}
                  className="bg-[#163063] text-white hover:bg-[#2360A5]"
                >
                  {isMutating ? "جاري الحفظ..." : "حفظ المسودة"}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
