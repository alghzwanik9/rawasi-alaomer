"use client";

import React, { useState, useEffect } from "react";
import {
  Target,
  Plus,
  Users2,
  TrendingUp,
  Award,
  CheckCircle2,
  Building,
  X,
} from "lucide-react";
import {
  InitiativeRecord,
  SEEDED_INITIATIVES,
} from "@/data/portalEnterpriseSeed";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const INPUT_CLASS =
  "h-10 w-full rounded-xl border border-[#CBD5E1] bg-white px-3.5 text-sm text-[#163063] placeholder:text-[#475569]/60 focus-visible:border-[#2360A5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3488C4]/40";

export default function InitiativesDashboard() {
  const [initiatives, setInitiatives] =
    useState<InitiativeRecord[]>(SEEDED_INITIATIVES);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");

  const [newInitiative, setNewInitiative] = useState({
    title: "",
    partnerName: "",
    sector: "الحوكمة والتمكين",
    targetBeneficiaries: 25,
    achievedBeneficiaries: 5,
    progressPct: 20,
    sroiScore: "1 : 4.0",
    budget: "500,000 ريال",
    milestone1: "التشخيص وحصر الاحتياج الميداني",
    milestone2: "تنفيذ الورش والبرامج التدريبية والاستشارية",
    milestone3: "إصدار تقرير قياس الأثر والاعتماد الرسمي",
  });

  useEffect(() => {
    let active = true;
    void (async () => {
      try {
        const res = await fetch("/api/initiatives");
        const data = await res.json();
        if (active && data.initiatives) setInitiatives(data.initiatives);
      } catch {
        // Ignored
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  const handleToggleMilestone = async (id: string, milestoneIdx: number) => {
    try {
      const res = await fetch("/api/initiatives", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, milestoneIdx }),
      });
      const data = await res.json();
      if (data.success && data.updated) {
        setInitiatives((prev) =>
          prev.map((item) => (item.id === id ? data.updated : item))
        );
      }
    } catch {
      // Offline fallback
    }
  };

  const handleCreateInitiative = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const milestones = [
        { title: newInitiative.milestone1, completed: true },
        { title: newInitiative.milestone2, completed: false },
        { title: newInitiative.milestone3, completed: false },
      ].filter((m) => Boolean(m.title));

      const res = await fetch("/api/initiatives", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: newInitiative.title,
          partnerName: newInitiative.partnerName,
          sector: newInitiative.sector,
          targetBeneficiaries: newInitiative.targetBeneficiaries,
          achievedBeneficiaries: newInitiative.achievedBeneficiaries,
          progressPct: newInitiative.progressPct,
          sroiScore: newInitiative.sroiScore,
          budget: newInitiative.budget,
          milestones,
        }),
      });

      const data = await res.json();
      if (data.success && data.initiative) {
        setInitiatives((prev) => [data.initiative, ...prev]);
        setSuccessMsg(`تم إطلاق المبادرة (${newInitiative.title}) بنجاح!`);
        setTimeout(() => setSuccessMsg(""), 4000);
        setIsModalOpen(false);
        setNewInitiative({
          title: "",
          partnerName: "",
          sector: "الحوكمة والتمكين",
          targetBeneficiaries: 25,
          achievedBeneficiaries: 5,
          progressPct: 20,
          sroiScore: "1 : 4.0",
          budget: "500,000 ريال",
          milestone1: "التشخيص وحصر الاحتياج الميداني",
          milestone2: "تنفيذ الورش والبرامج التدريبية والاستشارية",
          milestone3: "إصدار تقرير قياس الأثر والاعتماد الرسمي",
        });
      }
    } catch {
      // Offline
    }
  };

  const totalBeneficiaries = initiatives.reduce(
    (sum, i) => sum + i.achievedBeneficiaries,
    0
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[#E2ECF5] bg-white p-6 sm:flex-row sm:items-center">
        <div>
          <Badge
            variant="secondary"
            className="mb-2 gap-1.5 border border-[#47A3B8]/30 bg-[#47A3B8]/15 px-2.5 py-0.5 text-xs font-medium text-[#163063]"
          >
            <Target className="size-3.5 text-[#2360A5]" />
            مختبر المبادرات والأثر التنموي
          </Badge>
          <h1 className="text-2xl font-bold text-[#163063]">
            إدارة المبادرات المجتمعية وقياس العائد التنموي
          </h1>
          <p className="mt-1 text-sm text-[#475569]">
            متابعة برامج تمكين الجمعيات والأوقاف، نسب الإنجاز الميداني، ومؤشرات
            العائد الاجتماعي{" "}
            <span dir="ltr" className="inline-block whitespace-nowrap">
              (SROI)
            </span>
            {"\u200F"}.
          </p>
        </div>

        <Button
          type="button"
          size="lg"
          onClick={() => setIsModalOpen(true)}
          className="w-fit shrink-0 bg-[#163063] text-white hover:bg-[#2360A5]"
        >
          <Plus className="size-4" />
          <span>إطلاق مبادرة جديدة</span>
        </Button>
      </div>

      {/* Success Banner */}
      {successMsg && (
        <div
          role="status"
          className="flex items-center gap-2.5 rounded-xl border border-emerald-500/20 bg-emerald-500/10 px-4 py-3 text-sm font-medium text-emerald-800"
        >
          <CheckCircle2 className="size-4 shrink-0 text-emerald-600" />
          <span>{successMsg}</span>
        </div>
      )}

      {/* 4 KPI Cards (gap-6, p-6) */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-[#E2ECF5] bg-white p-6">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-xs font-medium text-[#475569]">
              المبادرات النشطة
            </span>
            <Target className="size-5 text-[#2360A5]" />
          </div>
          <div className="font-mono text-3xl font-bold text-[#163063] tabular-nums">
            <span dir="ltr" className="inline-block whitespace-nowrap">
              {initiatives.length}
            </span>
          </div>
          <p className="mt-2 text-xs text-emerald-700">تغطي مسارات استراتيجية</p>
        </div>

        <div className="rounded-2xl border border-[#E2ECF5] bg-white p-6">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-xs font-medium text-[#475569]">
              المستفيدون المحققون
            </span>
            <Users2 className="size-5 text-emerald-600" />
          </div>
          <div className="flex items-baseline gap-1.5">
            <span
              dir="ltr"
              className="inline-block whitespace-nowrap font-mono text-3xl font-bold text-[#163063] tabular-nums"
            >
              {totalBeneficiaries}
            </span>
            <span className="text-sm font-medium text-[#475569]">جهة</span>
          </div>
          <p className="mt-2 text-xs text-[#475569]">جمعيات ومؤسسات وأوقاف</p>
        </div>

        <div className="rounded-2xl border border-[#E2ECF5] bg-white p-6">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-xs font-medium text-[#475569]">
              متوسط مؤشر{" "}
              <span dir="ltr" className="inline-block whitespace-nowrap">
                SROI
              </span>
            </span>
            <TrendingUp className="size-5 text-[#47A3B8]" />
          </div>
          <div className="font-mono text-3xl font-bold text-[#163063] tabular-nums">
            <span dir="ltr" className="inline-block whitespace-nowrap">
              1 : 4.6
            </span>
          </div>
          <p className="mt-2 text-xs text-[#2360A5]">عائد اجتماعي مضاعف</p>
        </div>

        <div className="rounded-2xl border border-[#E2ECF5] bg-white p-6">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-xs font-medium text-[#475569]">
              الميزانية الملتزم بها
            </span>
            <Award className="size-5 text-amber-600" />
          </div>
          <div className="flex items-baseline gap-1.5">
            <span
              dir="ltr"
              className="inline-block whitespace-nowrap font-mono text-3xl font-bold text-[#163063] tabular-nums"
            >
              1.45M
            </span>
            <span className="text-sm font-medium text-[#475569]">ر.س</span>
          </div>
          <p className="mt-2 text-xs text-[#475569]">تمويل تشاركي ومؤسسي</p>
        </div>
      </div>

      {/* Initiatives Interactive Cards */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {initiatives.map((item) => (
          <div
            key={item.id}
            className="flex flex-col justify-between rounded-2xl border border-[#E2ECF5] bg-white p-6 transition-colors hover:border-[#3488C4]"
          >
            <div className="space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <Badge
                    variant="secondary"
                    className="border border-[#2360A5]/20 bg-[#2360A5]/10 px-2.5 py-0.5 text-xs font-medium text-[#2360A5]"
                  >
                    {item.sector}
                  </Badge>
                  <h3 className="mt-2 text-base font-semibold leading-snug text-[#1E293B]">
                    {item.title}
                  </h3>
                  <div className="mt-1 flex items-center gap-1.5 text-xs text-[#475569]">
                    <Building className="size-3.5 text-[#2360A5]" />
                    <span>الشريك: {item.partnerName}</span>
                  </div>
                </div>

                <Badge
                  variant="secondary"
                  className="shrink-0 border border-[#47A3B8]/30 bg-[#47A3B8]/15 px-2.5 py-1 font-mono text-xs font-semibold text-[#163063]"
                >
                  <span dir="ltr" className="inline-block whitespace-nowrap">
                    {item.sroiScore}
                  </span>
                </Badge>
              </div>

              {/* Progress Bar */}
              <div>
                <div className="mb-1.5 flex items-center justify-between text-xs">
                  <span className="font-medium text-[#475569]">
                    نسبة الإنجاز الميداني
                  </span>
                  <span className="font-semibold text-[#163063]">
                    <span
                      dir="ltr"
                      className="inline-block whitespace-nowrap font-mono tabular-nums"
                    >
                      {item.progressPct}%
                    </span>{" "}
                    (
                    <span
                      dir="ltr"
                      className="inline-block whitespace-nowrap font-mono tabular-nums"
                    >
                      {item.achievedBeneficiaries} / {item.targetBeneficiaries}
                    </span>
                    )
                  </span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-[#F2F8FC]">
                  <div
                    className="h-full rounded-full bg-[#2360A5] transition-all duration-300"
                    style={{ width: `${item.progressPct}%` }}
                  />
                </div>
              </div>

              {/* Milestones Checklist (min-h-12 clickable rows) */}
              <div className="space-y-2 rounded-xl border border-[#E2ECF5] bg-[#F8FAFC] p-4">
                <div className="mb-1 text-xs font-semibold text-[#163063]">
                  المحطات التنفيذية (انقر لتحديث الحالة)
                </div>
                {item.milestones.map((m, idx) => (
                  <button
                    type="button"
                    key={idx}
                    onClick={() => handleToggleMilestone(item.id, idx)}
                    className="flex min-h-12 w-full items-center justify-between gap-3 rounded-xl border border-[#E2ECF5] bg-white px-3.5 py-2.5 text-right text-xs transition-colors hover:border-[#3488C4] hover:bg-[#F8FAFC]"
                  >
                    <span
                      className={cn(
                        m.completed
                          ? "text-[#475569] line-through"
                          : "font-medium text-[#1E293B]"
                      )}
                    >
                      {m.title}
                    </span>
                    <Badge
                      variant="secondary"
                      className={cn(
                        "shrink-0 border px-2 py-0.5 text-[11px] font-medium",
                        m.completed
                          ? "border-emerald-500/20 bg-emerald-500/10 text-emerald-700"
                          : "border-amber-500/20 bg-amber-500/10 text-amber-700"
                      )}
                    >
                      {m.completed ? "منجز" : "قيد التنفيذ"}
                    </Badge>
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-[#E2ECF5] pt-4 text-xs">
              <span className="text-[#475569]">
                الموازنة:{" "}
                <strong className="font-mono font-semibold text-[#163063]">
                  {item.budget}
                </strong>
              </span>
              <Badge
                variant="secondary"
                className="border border-emerald-500/20 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-medium text-emerald-700"
              >
                نشطة ومتابعة ميدانياً
              </Badge>
            </div>
          </div>
        ))}
      </div>

      {/* Initiatives Registry Table (h-12 rows) */}
      <div className="overflow-hidden rounded-2xl border border-[#E2ECF5] bg-white">
        <div className="border-b border-[#E2ECF5] bg-[#F8FAFC] px-6 py-4">
          <h2 className="text-sm font-semibold text-[#163063]">
            سجل مؤشرات المبادرات والأثر الاجتماعي
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-right text-sm">
            <thead className="border-b border-[#E2ECF5] bg-[#F8FAFC] text-xs font-semibold text-[#475569]">
              <tr className="h-12">
                <th className="px-4 py-3.5">المبادرة</th>
                <th className="px-4 py-3.5">الشريك</th>
                <th className="px-4 py-3.5">المستفيدون</th>
                <th className="px-4 py-3.5">نسبة الإنجاز</th>
                <th className="px-4 py-3.5">مؤشر SROI</th>
                <th className="px-4 py-3.5">الموازنة</th>
              </tr>
            </thead>
            <tbody>
              {initiatives.map((item) => (
                <tr
                  key={`tbl-${item.id}`}
                  className="h-12 border-b border-[#E2ECF5] transition-colors last:border-b-0 hover:bg-[#F8FAFC]"
                >
                  <td className="px-4 py-3.5 text-xs font-semibold text-[#1E293B]">
                    {item.title}
                  </td>
                  <td className="px-4 py-3.5 text-xs text-[#475569]">
                    {item.partnerName}
                  </td>
                  <td className="px-4 py-3.5">
                    <span
                      dir="ltr"
                      className="inline-block whitespace-nowrap font-mono text-xs font-semibold text-[#163063]"
                    >
                      {item.achievedBeneficiaries} / {item.targetBeneficiaries}
                    </span>
                  </td>
                  <td className="px-4 py-3.5">
                    <Badge
                      variant="secondary"
                      className="border border-[#2360A5]/20 bg-[#2360A5]/10 px-2.5 py-0.5 font-mono text-xs font-semibold text-[#2360A5]"
                    >
                      <span dir="ltr" className="inline-block whitespace-nowrap">
                        {item.progressPct}%
                      </span>
                    </Badge>
                  </td>
                  <td className="px-4 py-3.5">
                    <span
                      dir="ltr"
                      className="inline-block whitespace-nowrap font-mono text-xs font-semibold text-[#163063]"
                    >
                      {item.sroiScore}
                    </span>
                  </td>
                  <td className="px-4 py-3.5 font-mono text-xs text-[#475569]">
                    {item.budget}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Initiative Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0E1D2B]/40 p-4 backdrop-blur-[1px]">
          <div className="w-full max-w-lg overflow-hidden rounded-2xl border border-[#E2ECF5] bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-[#E2ECF5] bg-[#163063] px-6 py-4 text-white">
              <div className="flex items-center gap-2">
                <Target className="size-4 text-[#47A3B8]" />
                <h3 className="text-sm font-semibold">
                  إطلاق مبادرة تنموية ومجتمعية جديدة
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                aria-label="إغلاق"
                className="text-white/80 hover:text-white"
              >
                <X className="size-5" />
              </button>
            </div>

            <form
              onSubmit={handleCreateInitiative}
              className="space-y-4 p-6 text-xs"
            >
              <div>
                <label className="mb-1.5 block font-semibold text-[#163063]">
                  اسم المبادرة
                </label>
                <input
                  type="text"
                  required
                  value={newInitiative.title}
                  onChange={(e) =>
                    setNewInitiative({
                      ...newInitiative,
                      title: e.target.value,
                    })
                  }
                  placeholder="مثال: مبادرة تأهيل الأوقاف السكنية"
                  className={INPUT_CLASS}
                />
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block font-semibold text-[#163063]">
                    الجهة الشريكة / الداعمة
                  </label>
                  <input
                    type="text"
                    required
                    value={newInitiative.partnerName}
                    onChange={(e) =>
                      setNewInitiative({
                        ...newInitiative,
                        partnerName: e.target.value,
                      })
                    }
                    placeholder="المركز الوطني، منصة إحسان..."
                    className={INPUT_CLASS}
                  />
                </div>
                <div>
                  <label className="mb-1.5 block font-semibold text-[#163063]">
                    المسار / المجال
                  </label>
                  <input
                    type="text"
                    required
                    value={newInitiative.sector}
                    onChange={(e) =>
                      setNewInitiative({
                        ...newInitiative,
                        sector: e.target.value,
                      })
                    }
                    className={INPUT_CLASS}
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="mb-1.5 block font-semibold text-[#163063]">
                    المستهدفون
                  </label>
                  <input
                    type="number"
                    dir="ltr"
                    required
                    value={newInitiative.targetBeneficiaries}
                    onChange={(e) =>
                      setNewInitiative({
                        ...newInitiative,
                        targetBeneficiaries: Number(e.target.value),
                      })
                    }
                    className={cn(INPUT_CLASS, "font-mono text-right")}
                  />
                </div>
                <div>
                  <label className="mb-1.5 block font-semibold text-[#163063]">
                    المحقق حالياً
                  </label>
                  <input
                    type="number"
                    dir="ltr"
                    required
                    value={newInitiative.achievedBeneficiaries}
                    onChange={(e) =>
                      setNewInitiative({
                        ...newInitiative,
                        achievedBeneficiaries: Number(e.target.value),
                      })
                    }
                    className={cn(INPUT_CLASS, "font-mono text-right")}
                  />
                </div>
                <div>
                  <label className="mb-1.5 block font-semibold text-[#163063]">
                    مؤشر SROI
                  </label>
                  <input
                    type="text"
                    dir="ltr"
                    required
                    value={newInitiative.sroiScore}
                    onChange={(e) =>
                      setNewInitiative({
                        ...newInitiative,
                        sroiScore: e.target.value,
                      })
                    }
                    className={cn(INPUT_CLASS, "font-mono text-right")}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="block font-semibold text-[#163063]">
                  المحطات التنفيذية الثلاث
                </label>
                <input
                  type="text"
                  required
                  value={newInitiative.milestone1}
                  onChange={(e) =>
                    setNewInitiative({
                      ...newInitiative,
                      milestone1: e.target.value,
                    })
                  }
                  className={INPUT_CLASS}
                />
                <input
                  type="text"
                  required
                  value={newInitiative.milestone2}
                  onChange={(e) =>
                    setNewInitiative({
                      ...newInitiative,
                      milestone2: e.target.value,
                    })
                  }
                  className={INPUT_CLASS}
                />
                <input
                  type="text"
                  required
                  value={newInitiative.milestone3}
                  onChange={(e) =>
                    setNewInitiative({
                      ...newInitiative,
                      milestone3: e.target.value,
                    })
                  }
                  className={INPUT_CLASS}
                />
              </div>

              <div className="flex items-center justify-end gap-2 border-t border-[#E2ECF5] pt-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setIsModalOpen(false)}
                >
                  إلغاء
                </Button>
                <Button
                  type="submit"
                  className="bg-[#163063] text-white hover:bg-[#2360A5]"
                >
                  اعتماد وإطلاق المبادرة
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
