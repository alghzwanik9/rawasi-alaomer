"use client";

import React from "react";
import { ShieldCheck, FileText } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import { OFFICIAL_CONTACT } from "@/lib/constants";

export function LegalModals() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3 text-xs text-[#475569]">
      {/* Privacy Policy Dialog */}
      <Dialog>
        <DialogTrigger asChild>
          <button
            type="button"
            className="cursor-pointer rounded px-1 py-0.5 text-xs font-medium text-[#475569] underline-offset-4 transition-colors hover:text-[#163063] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3488C4]"
          >
            سياسة الخصوصية
          </button>
        </DialogTrigger>

        <DialogContent
          dir="rtl"
          className="max-h-[85vh] overflow-y-auto rounded-2xl border border-[#E2ECF5] bg-white p-6 text-right sm:max-w-2xl md:p-8"
        >
          <DialogHeader className="text-right">
            <div className="mb-2 inline-flex w-fit items-center gap-2 rounded-full border border-[#47A3B8]/30 bg-[#F2F8FC] px-3 py-1 text-xs font-semibold text-[#163063]">
              <ShieldCheck className="size-3.5 text-[#47A3B8]" />
              <span>حماية البيانات الشخصية</span>
            </div>
            <DialogTitle className="text-xl font-bold leading-snug text-[#163063] md:text-2xl">
              سياسة الخصوصية وحماية البيانات الشخصية
            </DialogTitle>
            <DialogDescription className="text-sm leading-[1.65] text-[#475569]">
              تلتزم شركة رواسي العمر للتطوير والاستدامة المؤسسية بحماية خصوصية
              بيانات شركائها ومستفيديها وفق نظام حماية البيانات الشخصية السعودي{" "}
              <span
                dir="ltr"
                className="inline-block whitespace-nowrap font-mono font-medium text-[#163063]"
              >
                (PDPL)
              </span>{" "}
              الصادر بالمرسوم الملكي رقم م/19 وتاريخ{" "}
              <span
                dir="ltr"
                className="inline-block whitespace-nowrap font-mono"
              >
                1443/02/09
              </span>
              هـ ولوائحه التنفيذية الصادرة عن سدايا{" "}
              <span
                dir="ltr"
                className="inline-block whitespace-nowrap font-mono"
              >
                (SDAIA)
              </span>
              {"\u200F"}.
            </DialogDescription>
          </DialogHeader>

          <Separator className="my-2 bg-[#E2ECF5]" />

          <div className="space-y-5 text-sm leading-[1.7] text-[#475569]">
            <section className="space-y-1.5">
              <h3 className="text-base font-semibold text-[#163063]">
                أولاً: نطاق البيانات التي يتم جمعها
              </h3>
              <p>
                نجمع الحد الأدنى اللازم من البيانات التي يقدمها ممثلو الجمعيات
                الأهلية، الأوقاف، الجهات المانحة، وشركات القطاع الخاص طوعياً عبر
                معالج بدء المشروع أو قنوات التواصل المباشر، وتشمل: اسم ممثل
                الجهة، المسمى الوظيفي، رقم الجوال، البريد الإلكتروني الرسمي،
                وبيانات نطاق المشروع والميزانية التقديرية.
              </p>
            </section>

            <section className="space-y-1.5">
              <h3 className="text-base font-semibold text-[#163063]">
                ثانياً: أغراض معالجة البيانات
              </h3>
              <ul className="list-disc space-y-1 ps-5">
                <li>
                  دراسة وتأهيل طلبات المشاريع وإعداد العروض الفنية والمالية
                  المتخصصة.
                </li>
                <li>
                  التواصل التنفيذي وتنسيق جلسات المواءمة والمتابعة عبر القنوات
                  المعتمدة.
                </li>
                <li>
                  تحسين جودة الأدلة الإرشادية والنماذج المتاحة في منصة «مرجع
                  الجمعيات».
                </li>
              </ul>
            </section>

            <section className="space-y-1.5">
              <h3 className="text-base font-semibold text-[#163063]">
                ثالثاً: أمن المعلومات وعدم الإفصاح
              </h3>
              <p>
                تُحفظ كافة البيانات والوثائق في بيئة رقمية مؤمّنة ومشفرة وفق
                ضوابط الأمن السيبراني الوطنية. لا تقوم شركة رواسي العمر ببيع أو
                تأجير أو مشاركة بيانات العملاء مع أي طرف ثالث إلا بموافقة خطية
                مسبقة أو استيفاءً لمتطلب نظامي من الجهات المختصة في المملكة.
              </p>
            </section>

            <section className="space-y-1.5">
              <h3 className="text-base font-semibold text-[#163063]">
                رابعاً: حقوق صاحب البيانات والتواصل
              </h3>
              <p>
                يحق لكم في أي وقت طلب الاطلاع على بياناتكم الشخصية، أو تصحيحها،
                أو طلب إتلافها وسحب الموافقة على معالجتها عبر التواصل المباشر مع
                فريق الحوكمة والخصوصية على البريد الإلكتروني{" "}
                <a
                  href={`mailto:${OFFICIAL_CONTACT.email}`}
                  className="font-medium text-[#2360A5] underline underline-offset-2 hover:text-[#163063]"
                >
                  <span
                    dir="ltr"
                    className="inline-block whitespace-nowrap font-mono"
                  >
                    {OFFICIAL_CONTACT.email}
                  </span>
                </a>{" "}
                أو عبر الرقم الموحد{" "}
                <a
                  href={OFFICIAL_CONTACT.telUrl}
                  className="font-medium text-[#2360A5] underline underline-offset-2 hover:text-[#163063]"
                >
                  <span
                    dir="ltr"
                    className="inline-block whitespace-nowrap font-mono tabular-nums"
                  >
                    {OFFICIAL_CONTACT.display}
                  </span>
                </a>
                {"\u200F"}.
              </p>
            </section>
          </div>
        </DialogContent>
      </Dialog>

      <span aria-hidden="true" className="text-[#CBD5E1]">
        •
      </span>

      {/* Terms and Conditions Dialog */}
      <Dialog>
        <DialogTrigger asChild>
          <button
            type="button"
            className="cursor-pointer rounded px-1 py-0.5 text-xs font-medium text-[#475569] underline-offset-4 transition-colors hover:text-[#163063] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3488C4]"
          >
            الشروط والأحكام
          </button>
        </DialogTrigger>

        <DialogContent
          dir="rtl"
          className="max-h-[85vh] overflow-y-auto rounded-2xl border border-[#E2ECF5] bg-white p-6 text-right sm:max-w-2xl md:p-8"
        >
          <DialogHeader className="text-right">
            <div className="mb-2 inline-flex w-fit items-center gap-2 rounded-full border border-[#3488C4]/25 bg-[#F2F8FC] px-3 py-1 text-xs font-semibold text-[#2360A5]">
              <FileText className="size-3.5 text-[#2360A5]" />
              <span>الإطار النظامي لاستخدام المنصة</span>
            </div>
            <DialogTitle className="text-xl font-bold leading-snug text-[#163063] md:text-2xl">
              الشروط والأحكام العامة
            </DialogTitle>
            <DialogDescription className="text-sm leading-[1.65] text-[#475569]">
              تنظم هذه الشروط والأحكام استخدام الموقع الإلكتروني لشركة رواسي
              العمر للتطوير والاستدامة المؤسسية ومنصة «مرجع الجمعيات» والخدمات
              الرقمية المرتبطة بها.
            </DialogDescription>
          </DialogHeader>

          <Separator className="my-2 bg-[#E2ECF5]" />

          <div className="space-y-5 text-sm leading-[1.7] text-[#475569]">
            <section className="space-y-1.5">
              <h3 className="text-base font-semibold text-[#163063]">
                أولاً: نطاق الخدمة والالتزام التعاقدي
              </h3>
              <p>
                يمثل تقديم طلب عبر «معالج بدء المشروع» أو قنوات التواصل خطوة
                استكشافية أولية لدراسة الاحتياج وتأهيل النطاق، ولا ينشئ التزاماً
                تعاقدياً ملزماً إلا بعد توقيع عقد تقديم الخدمات المعتمد واعتماد
                اتفاقية مستوى الخدمة{" "}
                <span
                  dir="ltr"
                  className="inline-block whitespace-nowrap font-mono font-medium text-[#163063]"
                >
                  (SLA)
                </span>{" "}
                ونطاق المخرجات بين الطرفين.
              </p>
            </section>

            <section className="space-y-1.5">
              <h3 className="text-base font-semibold text-[#163063]">
                ثانياً: استخدام أدلة ونماذج «مرجع الجمعيات»
              </h3>
              <p>
                الأدلة الإجرائية والنماذج القابلة للتحميل في منصة «مرجع
                الجمعيات» مُعدة بغرض الإرشاد المهني والتمكين المؤسسي للجمعيات
                الأهلية والمنظمات غير الربحية استناداً إلى اللوائح المعلنة من
                المركز الوطني لتنمية القطاع غير الربحي، ويُراعى التحقق من أحدث
                التعاميم الصادرة عن الجهات الإشرافية عند التطبيق الفعلي.
              </p>
            </section>

            <section className="space-y-1.5">
              <h3 className="text-base font-semibold text-[#163063]">
                ثالثاً: حقوق الملكية الفكرية
              </h3>
              <p>
                جميع المحتويات التحريرية والمنهجيات والتصاميم والعلامات التجارية
                والشعارات المنشورة على المنصة مملوكة حصرياً لشركة رواسي العمر
                ومحمية بموجب أنظمة الملكية الفكرية في المملكة العربية السعودية،
                ويُسمح للجمعيات والمستفيدين باستخدام النماذج الاسترشادية لأغراضهم
                المؤسسية الداخلية غير التجارية فقط.
              </p>
            </section>

            <section className="space-y-1.5">
              <h3 className="text-base font-semibold text-[#163063]">
                رابعاً: القانون الواجب التطبيق والاختصاص القضائي
              </h3>
              <p>
                تخضع هذه الشروط والأحكام وتُفسر وفقاً للأنظمة واللوائح المعمول
                بها في المملكة العربية السعودية، وتختص المحاكم المختصة في مدينة
                الرياض بالنظر في أي نزاع ينشأ عن تطبيقها أو تفسيرها.
              </p>
            </section>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

export default LegalModals;
