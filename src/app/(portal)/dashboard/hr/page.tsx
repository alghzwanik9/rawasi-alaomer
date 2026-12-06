"use client";

import React, { useState, useEffect } from "react";
import {
  Users2,
  Clock,
  CalendarCheck2,
  CalendarX2,
  UserPlus,
  Plus,
  CheckCircle2,
  X,
} from "lucide-react";
import { AttendanceRecord, LeaveRecord } from "@/data/portalEnterpriseSeed";
import { SEEDED_TEAM_MEMBERS, TeamMember } from "@/data/portalSeed";
import { DEMO_USERS, getCurrentUser, UserProfile } from "@/data/portalAuth";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const INPUT_CLASS =
  "h-10 w-full rounded-xl border border-[#CBD5E1] bg-white px-3.5 text-sm text-[#163063] placeholder:text-[#475569]/60 focus-visible:border-[#2360A5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3488C4]/40";

export default function HRManagementPage() {
  const [currentUser, setCurrentUser] = useState<UserProfile>(
    DEMO_USERS.super_admin
  );
  const [attendance, setAttendance] = useState<AttendanceRecord[]>([]);
  const [leaves, setLeaves] = useState<LeaveRecord[]>([]);
  const [team, setTeam] = useState<TeamMember[]>(SEEDED_TEAM_MEMBERS);
  const [activeTab, setActiveTab] = useState<"attendance" | "leaves" | "staff">(
    "attendance"
  );

  const [currentTime, setCurrentTime] = useState("");
  const [todayDate, setTodayDate] = useState("");
  const [hasClockedIn, setHasClockedIn] = useState(false);
  const [isClocking, setIsClocking] = useState(false);

  const [isAddStaffOpen, setIsAddStaffOpen] = useState(false);
  const [isLeaveModalOpen, setIsLeaveModalOpen] = useState(false);

  const [newStaff, setNewStaff] = useState({
    name: "",
    email: "",
    roleId: "sector_manager",
    department: "المشاريع والتطوير الإنشائي",
    phone: "",
    password: "Rawasi@2026!",
  });

  const [newLeave, setNewLeave] = useState({
    leaveType: "annual",
    startDate: "",
    endDate: "",
    daysCount: 1,
    reason: "",
  });

  const [successMsg, setSuccessMsg] = useState("");

  const fetchAttendance = async (staffName?: string) => {
    try {
      const res = await fetch("/api/hr/attendance");
      const data = await res.json();
      if (data.records) {
        setAttendance(data.records);
        const targetName = staffName || currentUser?.name;
        const myRecord = data.records.find(
          (r: AttendanceRecord) => r.staffName === targetName
        );
        if (myRecord) setHasClockedIn(Boolean(myRecord.checkIn));
      }
    } catch {
      // Ignored
    }
  };

  const fetchLeaves = async () => {
    try {
      const res = await fetch("/api/hr/leaves");
      const data = await res.json();
      if (data.leaves) setLeaves(data.leaves);
    } catch {
      // Ignored
    }
  };

  useEffect(() => {
    let active = true;
    const user = getCurrentUser();
    const now = new Date();
    const todayStr = now.toISOString().split("T")[0];

    const updateClock = () => {
      const current = new Date();
      setCurrentTime(
        current.toLocaleTimeString("en-GB", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        })
      );
    };

    queueMicrotask(() => {
      if (!active) return;
      setCurrentUser(user);
      setTodayDate(todayStr);
      setNewLeave((prev) => ({
        ...prev,
        startDate: todayStr,
        endDate: todayStr,
      }));
      updateClock();
      void fetchAttendance(user.name);
      void fetchLeaves();
    });

    const timer = setInterval(updateClock, 1000);

    return () => {
      active = false;
      clearInterval(timer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleClockAction = async (action: "check_in" | "check_out") => {
    setIsClocking(true);
    try {
      const res = await fetch("/api/hr/attendance", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action,
          staffId: currentUser?.role || "tm_1",
          staffName: currentUser?.name || "الموظف التنفيذي",
          department: currentUser?.department || "الإدارة العامة",
        }),
      });
      const data = await res.json();
      if (data.success) {
        setHasClockedIn(action === "check_in");
        setSuccessMsg(
          action === "check_in"
            ? "تم تسجيل حضورك اليوم بنجاح!"
            : "تم تسجيل انصرافك بنجاح!"
        );
        setTimeout(() => setSuccessMsg(""), 4000);
        fetchAttendance();
      }
    } finally {
      setIsClocking(false);
    }
  };

  const handleAddEmployee = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/staff", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newStaff),
      });
      const data = await res.json();
      if (data.success) {
        setSuccessMsg(
          `تمت إضافة الموظف (${newStaff.name}) وتفعيل حسابه الإداري بنجاح!`
        );
        setTimeout(() => setSuccessMsg(""), 4000);
        setIsAddStaffOpen(false);
        setTeam((prev) => [
          ...prev,
          {
            id: `tm_${Date.now()}`,
            name: newStaff.name,
            email: newStaff.email,
            role: newStaff.department,
            roleId: newStaff.roleId,
            department: newStaff.department,
            status: "نشط",
            accessScope: "صلاحيات قسم " + newStaff.department,
            lastLogin: "الآن (جديد)",
          },
        ]);
        setNewStaff({
          name: "",
          email: "",
          roleId: "sector_manager",
          department: "المشاريع والتطوير الإنشائي",
          phone: "",
          password: "Rawasi@2026!",
        });
      }
    } catch {
      // Offline
    }
  };

  const handleApplyLeave = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/hr/leaves", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...newLeave,
          staffName: currentUser?.name || "عضو الفريق",
          department: currentUser?.department || "المشاريع",
        }),
      });
      const data = await res.json();
      if (data.success) {
        setSuccessMsg("تم رفع طلب الإجازة للمراجعة والاعتماد بنجاح!");
        setTimeout(() => setSuccessMsg(""), 4000);
        setIsLeaveModalOpen(false);
        fetchLeaves();
      }
    } catch {
      // Offline
    }
  };

  const handleLeaveDecision = async (
    id: string,
    status: "approved" | "rejected"
  ) => {
    try {
      const res = await fetch("/api/hr/leaves", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status }),
      });
      const data = await res.json();
      if (data.success) {
        fetchLeaves();
      }
    } catch {
      // Offline
    }
  };

  const pendingLeavesCount = leaves.filter((l) => l.status === "pending").length;
  const approvedLeavesCount = leaves.filter(
    (l) => l.status === "approved"
  ).length;
  const totalHoursToday = attendance
    .reduce((sum, a) => sum + (a.totalHours || 8), 0)
    .toFixed(1);

  return (
    <div className="space-y-6">
      {/* Header & Live Attendance Clock */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[#E2ECF5] bg-white p-6 sm:flex-row sm:items-center">
        <div>
          <Badge
            variant="secondary"
            className="mb-2 gap-1.5 border border-[#47A3B8]/30 bg-[#47A3B8]/15 px-2.5 py-0.5 text-xs font-medium text-[#163063]"
          >
            <Users2 className="size-3.5 text-[#2360A5]" />
            نظام الموارد البشرية وشؤون الموظفين
          </Badge>
          <h1 className="text-2xl font-bold text-[#163063]">
            سجل الحضور والانصراف والكوادر الإدارية
          </h1>
          <p className="mt-1 text-sm text-[#475569]">
            إدارة أوقات الدوام الرسمي، متابعة الانضباط، وإدارة طلبات الإجازات
            والكوادر.
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-4 rounded-xl border border-[#E2ECF5] bg-[#F8FAFC] p-3.5">
          <div>
            <div className="text-[11px] font-medium text-[#475569]">
              التوقيت المعتمد
            </div>
            <div className="mt-0.5">
              <span
                dir="ltr"
                className="inline-block whitespace-nowrap font-mono text-base font-bold text-[#163063] tabular-nums"
              >
                {currentTime || "08:30:00"}
              </span>
            </div>
          </div>
          <Button
            type="button"
            onClick={() =>
              handleClockAction(hasClockedIn ? "check_out" : "check_in")
            }
            disabled={isClocking}
            size="default"
            className={cn(
              "font-semibold text-white",
              hasClockedIn
                ? "bg-amber-600 hover:bg-amber-700"
                : "bg-emerald-600 hover:bg-emerald-700"
            )}
          >
            <Clock className="size-4" />
            <span>{hasClockedIn ? "تسجيل الانصراف" : "تسجيل الحضور"}</span>
          </Button>
        </div>
      </div>

      {/* Success Toast Banner */}
      {successMsg && (
        <div
          role="status"
          className="flex items-center gap-2.5 rounded-xl border border-emerald-500/20 bg-emerald-500/10 px-4 py-3 text-sm font-medium text-emerald-800"
        >
          <CheckCircle2 className="size-4 shrink-0 text-emerald-600" />
          <span>{successMsg}</span>
        </div>
      )}

      {/* 4 KPI Cards (8px grid: gap-6, p-6) */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-[#E2ECF5] bg-white p-6">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-xs font-medium text-[#475569]">
              إجمالي الكوادر
            </span>
            <Users2 className="size-5 text-[#2360A5]" />
          </div>
          <div className="font-mono text-3xl font-bold text-[#163063] tabular-nums">
            <span dir="ltr" className="inline-block whitespace-nowrap">
              {team.length}
            </span>
          </div>
          <p className="mt-2 text-xs text-emerald-700">
            جميع الكوادر نشطة ومفعّلة
          </p>
        </div>

        <div className="rounded-2xl border border-[#E2ECF5] bg-white p-6">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-xs font-medium text-[#475569]">
              الحضور اليومي
            </span>
            <CalendarCheck2 className="size-5 text-emerald-600" />
          </div>
          <div className="font-mono text-3xl font-bold text-[#163063] tabular-nums">
            <span dir="ltr" className="inline-block whitespace-nowrap">
              {attendance.length} / {team.length}
            </span>
          </div>
          <p className="mt-2 text-xs text-[#475569]">
            نسبة الانضباط:{" "}
            <span
              dir="ltr"
              className="inline-block whitespace-nowrap font-mono font-semibold text-[#163063]"
            >
              92%
            </span>
          </p>
        </div>

        <div className="rounded-2xl border border-[#E2ECF5] bg-white p-6">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-xs font-medium text-[#475569]">
              الإجازات المعتمدة
            </span>
            <CalendarX2 className="size-5 text-amber-600" />
          </div>
          <div className="font-mono text-3xl font-bold text-[#163063] tabular-nums">
            <span dir="ltr" className="inline-block whitespace-nowrap">
              {approvedLeavesCount}
            </span>
          </div>
          <p className="mt-2 text-xs text-amber-700">
            <span
              dir="ltr"
              className="inline-block whitespace-nowrap font-mono font-semibold"
            >
              {pendingLeavesCount}
            </span>{" "}
            طلبات قيد المراجعة
          </p>
        </div>

        <div className="rounded-2xl border border-[#E2ECF5] bg-white p-6">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-xs font-medium text-[#475569]">
              ساعات العمل المنجزة
            </span>
            <Clock className="size-5 text-[#47A3B8]" />
          </div>
          <div className="font-mono text-3xl font-bold text-[#163063] tabular-nums">
            <span dir="ltr" className="inline-block whitespace-nowrap">
              {totalHoursToday}h
            </span>
          </div>
          <p className="mt-2 text-xs text-[#475569]">تراكمي لليوم الحالي</p>
        </div>
      </div>

      {/* Tabs & Context Actions */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E2ECF5] pb-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setActiveTab("attendance")}
            className={cn(
              "rounded-xl px-4 py-2 text-xs font-semibold transition-colors sm:text-sm",
              activeTab === "attendance"
                ? "bg-[#163063] text-white"
                : "text-[#475569] hover:bg-white hover:text-[#163063]"
            )}
          >
            سجل الحضور والانصراف
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("leaves")}
            className={cn(
              "inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition-colors sm:text-sm",
              activeTab === "leaves"
                ? "bg-[#163063] text-white"
                : "text-[#475569] hover:bg-white hover:text-[#163063]"
            )}
          >
            <span>طلبات الإجازات</span>
            {pendingLeavesCount > 0 && (
              <span
                dir="ltr"
                className="inline-block whitespace-nowrap rounded-full bg-amber-500/20 px-2 py-0.5 font-mono text-[11px] font-semibold text-amber-700"
              >
                {pendingLeavesCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("staff")}
            className={cn(
              "rounded-xl px-4 py-2 text-xs font-semibold transition-colors sm:text-sm",
              activeTab === "staff"
                ? "bg-[#163063] text-white"
                : "text-[#475569] hover:bg-white hover:text-[#163063]"
            )}
          >
            دليل الكوادر الوظيفية
          </button>
        </div>

        <div className="flex items-center gap-2">
          {activeTab === "leaves" && (
            <Button
              type="button"
              size="default"
              onClick={() => setIsLeaveModalOpen(true)}
              className="bg-[#163063] text-white hover:bg-[#2360A5]"
            >
              <Plus className="size-4" />
              <span>تقديم طلب إجازة</span>
            </Button>
          )}
          {activeTab === "staff" && (
            <Button
              type="button"
              size="default"
              onClick={() => setIsAddStaffOpen(true)}
              className="bg-[#163063] text-white hover:bg-[#2360A5]"
            >
              <UserPlus className="size-4" />
              <span>إضافة موظف جديد</span>
            </Button>
          )}
        </div>
      </div>

      {/* Tab 1: Attendance Table (min-h-12 rows) */}
      {activeTab === "attendance" && (
        <div className="overflow-hidden rounded-2xl border border-[#E2ECF5] bg-white">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E2ECF5] bg-[#F8FAFC] px-6 py-4">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#163063]">
              <CalendarCheck2 className="size-4 text-[#2360A5]" />
              <span>
                سجل حضور اليوم المعتمد{" "}
                {todayDate && (
                  <span
                    dir="ltr"
                    className="inline-block whitespace-nowrap font-mono text-[#2360A5]"
                  >
                    ({todayDate})
                  </span>
                )}
              </span>
            </div>
            <span className="text-xs text-[#475569]">
              يتم رصد الوقت آلياً وفق التوقيت الرسمي للمملكة
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-right text-sm">
              <thead className="border-b border-[#E2ECF5] bg-[#F8FAFC] text-xs font-semibold text-[#475569]">
                <tr className="h-12">
                  <th className="px-4 py-3.5">اسم الموظف</th>
                  <th className="px-4 py-3.5">القسم / الإدارة</th>
                  <th className="px-4 py-3.5">وقت الحضور</th>
                  <th className="px-4 py-3.5">وقت الانصراف</th>
                  <th className="px-4 py-3.5">إجمالي الساعات</th>
                  <th className="px-4 py-3.5">الحالة</th>
                  <th className="px-4 py-3.5">ملاحظات</th>
                </tr>
              </thead>
              <tbody>
                {attendance.map((record) => (
                  <tr
                    key={record.id}
                    className="h-12 border-b border-[#E2ECF5] transition-colors last:border-b-0 hover:bg-[#F8FAFC]"
                  >
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-2.5">
                        <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#2360A5]/10 text-xs font-semibold text-[#163063]">
                          {record.staffName.charAt(2) || "م"}
                        </div>
                        <span className="text-xs font-semibold text-[#1E293B]">
                          {record.staffName}
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-3.5 text-xs text-[#475569]">
                      {record.department}
                    </td>
                    <td className="px-4 py-3.5">
                      <span
                        dir="ltr"
                        className="inline-block whitespace-nowrap font-mono text-xs font-semibold text-emerald-700"
                      >
                        {record.checkIn}
                      </span>
                    </td>
                    <td className="px-4 py-3.5">
                      <span
                        dir="ltr"
                        className="inline-block whitespace-nowrap font-mono text-xs font-medium text-[#475569]"
                      >
                        {record.checkOut || "—"}
                      </span>
                    </td>
                    <td className="px-4 py-3.5">
                      {record.totalHours ? (
                        <span
                          dir="ltr"
                          className="inline-block whitespace-nowrap font-mono text-xs font-semibold text-[#163063]"
                        >
                          {record.totalHours}h
                        </span>
                      ) : (
                        <span className="text-xs text-[#475569]">قيد الدوام</span>
                      )}
                    </td>
                    <td className="px-4 py-3.5">
                      {record.status === "present" && (
                        <Badge
                          variant="secondary"
                          className="border border-emerald-500/20 bg-emerald-500/10 px-2.5 py-0.5 text-xs font-medium text-emerald-700"
                        >
                          حاضر في الموعد
                        </Badge>
                      )}
                      {record.status === "late" && (
                        <Badge
                          variant="secondary"
                          className="border border-amber-500/20 bg-amber-500/10 px-2.5 py-0.5 text-xs font-medium text-amber-700"
                        >
                          تأخر عن الموعد
                        </Badge>
                      )}
                      {record.status === "excused" && (
                        <Badge
                          variant="secondary"
                          className="border border-[#2360A5]/20 bg-[#2360A5]/10 px-2.5 py-0.5 text-xs font-medium text-[#2360A5]"
                        >
                          مستأذن بعذر
                        </Badge>
                      )}
                    </td>
                    <td className="max-w-[200px] truncate px-4 py-3.5 text-xs text-[#475569]">
                      {record.notes || "—"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab 2: Leaves Management */}
      {activeTab === "leaves" && (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {leaves.map((l) => (
            <div
              key={l.id}
              className="flex flex-col justify-between gap-4 rounded-2xl border border-[#E2ECF5] bg-white p-6"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="text-sm font-semibold text-[#1E293B]">
                    {l.staffName}
                  </h3>
                  <p className="mt-0.5 text-xs text-[#475569]">
                    {l.department} •{" "}
                    <span className="font-medium text-[#2360A5]">
                      {l.leaveTypeName}
                    </span>
                  </p>
                </div>

                <div>
                  {l.status === "approved" && (
                    <Badge
                      variant="secondary"
                      className="border border-emerald-500/20 bg-emerald-500/10 px-2.5 py-0.5 text-xs font-medium text-emerald-700"
                    >
                      معتمدة
                    </Badge>
                  )}
                  {l.status === "pending" && (
                    <Badge
                      variant="secondary"
                      className="border border-amber-500/20 bg-amber-500/10 px-2.5 py-0.5 text-xs font-medium text-amber-700"
                    >
                      قيد الاعتماد
                    </Badge>
                  )}
                  {l.status === "rejected" && (
                    <Badge
                      variant="secondary"
                      className="border border-rose-500/20 bg-rose-500/10 px-2.5 py-0.5 text-xs font-medium text-rose-700"
                    >
                      مرفوضة
                    </Badge>
                  )}
                </div>
              </div>

              <div className="space-y-2 rounded-xl border border-[#E2ECF5] bg-[#F8FAFC] p-4 text-xs">
                <div className="flex flex-wrap justify-between gap-2 text-[#475569]">
                  <span>الفترة:</span>
                  <span className="font-semibold text-[#163063]">
                    <span
                      dir="ltr"
                      className="inline-block whitespace-nowrap font-mono"
                    >
                      {l.startDate} → {l.endDate}
                    </span>{" "}
                    (
                    <span
                      dir="ltr"
                      className="inline-block whitespace-nowrap font-mono"
                    >
                      {l.daysCount}
                    </span>{" "}
                    أيام)
                  </span>
                </div>
                <div className="flex flex-wrap justify-between gap-2 text-[#475569]">
                  <span>السبب:</span>
                  <span className="text-[#1E293B]">{l.reason}</span>
                </div>
                {l.approvedBy && (
                  <div className="flex justify-between border-t border-[#E2ECF5] pt-2 font-medium text-emerald-700">
                    <span>تم الاعتماد بواسطة:</span>
                    <span>{l.approvedBy}</span>
                  </div>
                )}
              </div>

              {l.status === "pending" && (
                <div className="flex items-center gap-3 border-t border-[#E2ECF5] pt-4">
                  <Button
                    type="button"
                    size="default"
                    onClick={() => handleLeaveDecision(l.id, "approved")}
                    className="flex-1 bg-emerald-600 text-white hover:bg-emerald-700"
                  >
                    اعتماد الإجازة
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    size="default"
                    onClick={() => handleLeaveDecision(l.id, "rejected")}
                    className="flex-1 border-rose-500/25 bg-rose-500/10 text-rose-700 hover:bg-rose-500/20"
                  >
                    رفض الطلب
                  </Button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Tab 3: Staff Roster */}
      {activeTab === "staff" && (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {team.map((member) => (
            <div
              key={member.id}
              className="flex flex-col justify-between rounded-2xl border border-[#E2ECF5] bg-white p-6"
            >
              <div>
                <div className="mb-4 flex items-center justify-between">
                  <div className="flex size-10 items-center justify-center rounded-xl bg-[#163063] text-sm font-bold text-white">
                    {member.name.charAt(2) || "م"}
                  </div>
                  <Badge
                    variant="secondary"
                    className="border border-emerald-500/20 bg-emerald-500/10 px-2.5 py-0.5 text-xs font-medium text-emerald-700"
                  >
                    {member.status}
                  </Badge>
                </div>
                <h3 className="text-sm font-semibold text-[#1E293B]">
                  {member.name}
                </h3>
                <p className="mt-0.5 text-xs font-medium text-[#2360A5]">
                  {member.role}
                </p>
                <div className="mt-4 space-y-1.5 text-xs text-[#475569]">
                  <div>
                    القسم:{" "}
                    <strong className="font-medium text-[#1E293B]">
                      {member.department}
                    </strong>
                  </div>
                  <div>
                    البريد:{" "}
                    <span
                      dir="ltr"
                      className="inline-block whitespace-nowrap font-mono font-medium text-[#1E293B]"
                    >
                      {member.email}
                    </span>
                  </div>
                </div>
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-[#E2ECF5] pt-3 text-xs text-[#475569]">
                <span
                  dir="ltr"
                  className="inline-block whitespace-nowrap font-mono text-[11px]"
                >
                  {member.roleId}
                </span>
                <span>{member.lastLogin}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal: Add Employee */}
      {isAddStaffOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0E1D2B]/40 p-4 backdrop-blur-[1px]">
          <div className="w-full max-w-lg overflow-hidden rounded-2xl border border-[#E2ECF5] bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-[#E2ECF5] bg-[#163063] px-6 py-4 text-white">
              <div className="flex items-center gap-2">
                <UserPlus className="size-4 text-[#47A3B8]" />
                <h3 className="text-sm font-semibold">
                  إضافة وتأهيل موظف جديد في المنظومة
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIsAddStaffOpen(false)}
                aria-label="إغلاق"
                className="text-white/80 hover:text-white"
              >
                <X className="size-5" />
              </button>
            </div>

            <form onSubmit={handleAddEmployee} className="space-y-4 p-6 text-xs">
              <div>
                <label className="mb-1.5 block font-semibold text-[#163063]">
                  الاسم الكامل للموظف
                </label>
                <input
                  type="text"
                  required
                  value={newStaff.name}
                  onChange={(e) =>
                    setNewStaff({ ...newStaff, name: e.target.value })
                  }
                  placeholder="مثال: أ. محمد بن خالد الشمري"
                  className={INPUT_CLASS}
                />
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block font-semibold text-[#163063]">
                    البريد المؤسسي
                  </label>
                  <input
                    type="email"
                    dir="ltr"
                    required
                    value={newStaff.email}
                    onChange={(e) =>
                      setNewStaff({ ...newStaff, email: e.target.value })
                    }
                    placeholder="m.shammari@rawasialomar.sa"
                    className={cn(INPUT_CLASS, "font-mono text-right")}
                  />
                </div>
                <div>
                  <label className="mb-1.5 block font-semibold text-[#163063]">
                    رقم الجوال
                  </label>
                  <input
                    type="tel"
                    dir="ltr"
                    required
                    value={newStaff.phone}
                    onChange={(e) =>
                      setNewStaff({ ...newStaff, phone: e.target.value })
                    }
                    placeholder="+966 5x xxx xxxx"
                    className={cn(INPUT_CLASS, "font-mono text-right")}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block font-semibold text-[#163063]">
                    الدور والصلاحية
                  </label>
                  <select
                    value={newStaff.roleId}
                    onChange={(e) =>
                      setNewStaff({ ...newStaff, roleId: e.target.value })
                    }
                    className={INPUT_CLASS}
                  >
                    <option value="sector_manager">مدير قطاع تنفيذي</option>
                    <option value="marjea_editor">محرر أدلة ونماذج</option>
                    <option value="governance_reviewer">مراجع حوكمة</option>
                    <option value="super_admin">مشرف عام وإدارة عليا</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1.5 block font-semibold text-[#163063]">
                    القسم / الإدارة
                  </label>
                  <select
                    value={newStaff.department}
                    onChange={(e) =>
                      setNewStaff({ ...newStaff, department: e.target.value })
                    }
                    className={INPUT_CLASS}
                  >
                    <option value="المشاريع والتطوير الإنشائي">
                      المشاريع والتطوير الإنشائي
                    </option>
                    <option value="التجهيز والتوريد">التجهيز والتوريد</option>
                    <option value="التقنية والحلول الذكية">
                      التقنية والحلول الذكية
                    </option>
                    <option value="الموارد البشرية والشؤون الإدارية">
                      الموارد البشرية والشؤون الإدارية
                    </option>
                    <option value="الامتثال والرقابة واللوائح">
                      الامتثال والرقابة واللوائح
                    </option>
                  </select>
                </div>
              </div>

              <div>
                <label className="mb-1.5 block font-semibold text-[#163063]">
                  كلمة المرور المؤقتة للحساب
                </label>
                <input
                  type="text"
                  dir="ltr"
                  required
                  value={newStaff.password}
                  onChange={(e) =>
                    setNewStaff({ ...newStaff, password: e.target.value })
                  }
                  className={cn(INPUT_CLASS, "font-mono text-right")}
                />
              </div>

              <div className="flex items-center justify-end gap-2 border-t border-[#E2ECF5] pt-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setIsAddStaffOpen(false)}
                >
                  إلغاء
                </Button>
                <Button
                  type="submit"
                  className="bg-[#163063] text-white hover:bg-[#2360A5]"
                >
                  حفظ وتفعيل الموظف
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Apply Leave */}
      {isLeaveModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0E1D2B]/40 p-4 backdrop-blur-[1px]">
          <div className="w-full max-w-md overflow-hidden rounded-2xl border border-[#E2ECF5] bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-[#E2ECF5] bg-[#163063] px-6 py-4 text-white">
              <h3 className="text-sm font-semibold">تقديم طلب إجازة رسمي</h3>
              <button
                type="button"
                onClick={() => setIsLeaveModalOpen(false)}
                aria-label="إغلاق"
                className="text-white/80 hover:text-white"
              >
                <X className="size-5" />
              </button>
            </div>

            <form onSubmit={handleApplyLeave} className="space-y-4 p-6 text-xs">
              <div>
                <label className="mb-1.5 block font-semibold text-[#163063]">
                  نوع الإجازة
                </label>
                <select
                  value={newLeave.leaveType}
                  onChange={(e) =>
                    setNewLeave({ ...newLeave, leaveType: e.target.value })
                  }
                  className={INPUT_CLASS}
                >
                  <option value="annual">إجازة اعتيادية سنوية</option>
                  <option value="emergency">
                    إجازة اضطرارية / استئذان رسمي
                  </option>
                  <option value="sick">إجازة مرضية موثقة</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1.5 block font-semibold text-[#163063]">
                    تاريخ البدء
                  </label>
                  <input
                    type="date"
                    dir="ltr"
                    required
                    value={newLeave.startDate}
                    onChange={(e) =>
                      setNewLeave({ ...newLeave, startDate: e.target.value })
                    }
                    className={cn(INPUT_CLASS, "font-mono")}
                  />
                </div>
                <div>
                  <label className="mb-1.5 block font-semibold text-[#163063]">
                    تاريخ الانتهاء
                  </label>
                  <input
                    type="date"
                    dir="ltr"
                    required
                    value={newLeave.endDate}
                    onChange={(e) =>
                      setNewLeave({ ...newLeave, endDate: e.target.value })
                    }
                    className={cn(INPUT_CLASS, "font-mono")}
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block font-semibold text-[#163063]">
                  عدد الأيام
                </label>
                <input
                  type="number"
                  dir="ltr"
                  min="1"
                  max="30"
                  required
                  value={newLeave.daysCount}
                  onChange={(e) =>
                    setNewLeave({
                      ...newLeave,
                      daysCount: Number(e.target.value),
                    })
                  }
                  className={cn(INPUT_CLASS, "font-mono text-right")}
                />
              </div>

              <div>
                <label className="mb-1.5 block font-semibold text-[#163063]">
                  سبب الإجازة والملاحظات
                </label>
                <textarea
                  required
                  rows={3}
                  value={newLeave.reason}
                  onChange={(e) =>
                    setNewLeave({ ...newLeave, reason: e.target.value })
                  }
                  placeholder="بيان سبب طلب الإجازة وترتيب المهام أثناء الغياب..."
                  className="w-full rounded-xl border border-[#CBD5E1] bg-white p-3 text-sm text-[#163063] focus-visible:border-[#2360A5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3488C4]/40"
                />
              </div>

              <div className="flex items-center justify-end gap-2 border-t border-[#E2ECF5] pt-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setIsLeaveModalOpen(false)}
                >
                  إلغاء
                </Button>
                <Button
                  type="submit"
                  className="bg-[#163063] text-white hover:bg-[#2360A5]"
                >
                  إرسال الطلب للاعتماد
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
