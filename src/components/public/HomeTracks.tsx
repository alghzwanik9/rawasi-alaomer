import React from "react";
import Link from "next/link";
import {
  HeartHandshake,
  Building2,
  Check,
  ArrowLeft,
} from "lucide-react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

const TRACKS = [
  {
    id: "non-profit",
    badge: "المؤسسات الأهلية والأوقاف",
    title: "بوابة القطاع غير الربحي والوقفي",
    description:
      "شريككم الاستراتيجي لتأسيس الجمعيات والمؤسسات الأهلية والأوقاف، وتطوير الأنظمة وحوكمتها التشغيلية، وصياغة المبادرات المجتمعية ذات الأثر التنموي الباقي.",
    icon: HeartHandshake,
    href: "/non-profit",
    cta: "استكشف خدمات القطاع غير الربحي",
    tinted: true,
    points: [
      "التأسيس واستخراج التراخيص النظامية من الجهات الرسمية",
      "بناء الاستراتيجيات المؤسسية وإعداد الأدلة واللوائح المنظمة",
      "تطبيق معايير الحوكمة والامتثال للوائح المركز الوطني",
      "تجهيز وتشغيل المبادرات الوقفية والمشاريع التنموية الكبرى",
    ],
  },
  {
    id: "commercial",
    badge: "قطاع الأعمال والمطورين",
    title: "بوابة الأعمال والمطورين والمستثمرين",
    description:
      "حلول استشارية وتنفيذية متقدمة في تصميم المشاريع، دراسات الجدوى والميزانيات، المتابعة والتقييم، وإدارة المخرجات بجودة قياسية وانضباط تشغيلي.",
    icon: Building2,
    href: "/sectors",
    cta: "استكشف حلول الأعمال والمستثمرين",
    tinted: false,
    points: [
      "إعداد وتصميم المشاريع وبناء وثائق المانحين والشركاء",
      "إعداد دراسات الاحتياج والجدوى وبناء الميزانيات التقديرية",
      "المتابعة والتقييم (M&E) وقياس مؤشرات الأداء والأثر SROI",
      "إغلاق المشاريع وتسوية المخرجات وإدارة فرص التوثيق المحوكمة",
    ],
  },
];

export function HomeTracks() {
  return (
    <section className="w-full bg-background py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-12 max-w-2xl text-right">
          <p className="text-xs font-semibold tracking-wide text-brand-blue">
            مسارات الخدمة الرئيسية
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-primary sm:text-4xl">
            وجهتان متكاملتان تلبيان تطلعات شركاء النجاح
          </h2>
          <p className="mt-3 text-base leading-relaxed text-muted-foreground">
            صممت رواسي العمر مساراتها لتقديم حلول تنفيذية دقيقة تلائم الاحتياجات
            المؤسسية للجهات غير الربحية والأهداف التوسعية للشركات الاستثمارية.
          </p>
        </div>

        {/* Clean Dual-Track Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
          {TRACKS.map((track) => {
            const Icon = track.icon;
            return (
              <Card
                key={track.id}
                className={`flex h-full flex-col justify-between border border-border ring-0 ${
                  track.tinted ? "bg-secondary/40" : "bg-card"
                }`}
              >
                <div>
                  <CardHeader className="gap-4 pb-4">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex size-11 items-center justify-center rounded-xl border border-border bg-background text-primary">
                        <Icon className="size-5 text-brand-blue" />
                      </div>
                      <Badge
                        variant="outline"
                        className="bg-background px-3 py-1 text-xs font-semibold text-primary"
                      >
                        {track.badge}
                      </Badge>
                    </div>

                    <div className="space-y-2 pt-1">
                      <CardTitle className="text-xl font-bold text-primary sm:text-2xl">
                        {track.title}
                      </CardTitle>
                      <CardDescription className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                        {track.description}
                      </CardDescription>
                    </div>
                  </CardHeader>

                  <CardContent className="pt-0">
                    <Separator className="mb-5" />
                    <ul className="space-y-3">
                      {track.points.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2.5 text-sm text-foreground"
                        >
                          <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-brand-teal/15 text-brand-teal">
                            <Check className="size-3" />
                          </span>
                          <span className="leading-relaxed">{point}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </div>

                <CardFooter className="mt-6 border-t border-border bg-transparent px-4 py-4">
                  <Button
                    asChild
                    variant={track.tinted ? "default" : "outline"}
                    size="lg"
                    className="w-full justify-between"
                  >
                    <Link href={track.href}>
                      <span>{track.cta}</span>
                      <ArrowLeft className="size-4" />
                    </Link>
                  </Button>
                </CardFooter>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default HomeTracks;
