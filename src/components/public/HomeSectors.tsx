import React from "react";
import Link from "next/link";
import {
  FileSpreadsheet,
  Calculator,
  FolderCheck,
  Activity,
  CheckCircle2,
  HeartHandshake,
  ArrowLeft,
  Layers,
} from "lucide-react";
import { OFFICIAL_SERVICES } from "@/data/siteContent";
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

function getServiceIcon(slug: string) {
  const iconClass = "size-5 text-brand-blue";
  switch (slug) {
    case "project-design":
      return <FileSpreadsheet className={iconClass} />;
    case "studies-budgets":
      return <Calculator className={iconClass} />;
    case "documentation-opportunities":
      return <FolderCheck className={iconClass} />;
    case "monitoring-evaluation":
      return <Activity className={iconClass} />;
    case "project-closure":
      return <CheckCircle2 className={iconClass} />;
    case "association-services":
      return <HeartHandshake className={iconClass} />;
    default:
      return <Layers className={iconClass} />;
  }
}

export function HomeSectors() {
  return (
    <section
      id="sectors"
      className="w-full border-y border-border bg-secondary/40 py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl text-right">
            <p className="text-xs font-semibold tracking-wide text-brand-blue">
              منظومة الخدمات الرسمية المعتمدة
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-primary sm:text-4xl">
              خدماتنا الست الأساسية
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">
              حلول استشارية وتنفيذية متكاملة تغطي دورة حياة المشاريع والتطوير
              المؤسسي وفق اشتراطات الجهات المانحة والمشرفة بالمملكة.
            </p>
          </div>

          <Button asChild variant="outline" size="lg" className="w-fit bg-background">
            <Link href="/sectors">
              <span>كافة تفاصيل الخدمات</span>
              <ArrowLeft className="size-4" />
            </Link>
          </Button>
        </div>

        {/* Clean 6-Card Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {OFFICIAL_SERVICES.map((srv) => (
            <Card
              key={srv.slug}
              className="flex h-full flex-col justify-between border border-border bg-card ring-0 transition-colors duration-200 hover:border-brand-sky/70"
            >
              <div>
                <CardHeader className="gap-3 pb-3">
                  <div className="flex items-center justify-between">
                    <div className="flex size-10 items-center justify-center rounded-lg border border-border bg-secondary">
                      {getServiceIcon(srv.slug)}
                    </div>
                    <span className="font-mono text-xs font-semibold text-muted-foreground tabular-nums">
                      {srv.number}
                    </span>
                  </div>

                  <div className="space-y-1 pt-1">
                    <CardTitle className="text-lg font-bold text-primary">
                      {srv.title}
                    </CardTitle>
                    {srv.enTitle && (
                      <p
                        dir="ltr"
                        className="text-right font-mono text-[11px] font-medium text-muted-foreground"
                      >
                        {srv.enTitle}
                      </p>
                    )}
                  </div>
                </CardHeader>

                <CardContent className="space-y-4">
                  <CardDescription className="text-sm leading-relaxed text-muted-foreground">
                    {srv.summary}
                  </CardDescription>

                  <div className="flex flex-wrap gap-1.5">
                    {srv.tags.slice(0, 3).map((tag) => (
                      <Badge
                        key={tag}
                        variant="secondary"
                        className="rounded-md px-2 py-0.5 text-[11px] font-medium text-primary/90"
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </div>

              <CardFooter className="mt-4 flex items-center justify-between gap-2 border-t border-border bg-secondary/30 px-4 py-3">
                <Button asChild size="sm" className="font-semibold">
                  <Link href={`/start-project?service=${srv.slug}`}>
                    <span>اطلب الخدمة</span>
                    <ArrowLeft className="size-3.5" />
                  </Link>
                </Button>

                <Button
                  asChild
                  variant="ghost"
                  size="sm"
                  className="text-muted-foreground hover:text-primary"
                >
                  <Link href={`/sectors/${srv.slug}`}>التفاصيل والمخرجات</Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

export default HomeSectors;
