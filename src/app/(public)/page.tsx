import React, { Suspense } from "react";
import { connection } from "next/server";
import { HomeHero } from "@/components/public/HomeHero";
import { HomeMetrics } from "@/components/public/HomeMetrics";
import { StrategicPartnershipBanner } from "@/components/public/StrategicPartnershipBanner";
import { HomeTracks } from "@/components/public/HomeTracks";
import { HomeSectors } from "@/components/public/HomeSectors";
import { HomePortfolio } from "@/components/public/HomePortfolio";
import { HomeMethodology } from "@/components/public/HomeMethodology";
import { HomeCta } from "@/components/public/HomeCta";
import { SiteSectionId } from "@/data/siteCms";
import { SEEDED_PORTFOLIO_PROJECTS } from "@/data/portalEnterpriseSeed";
import {
  getPublishedPortfolioProjects,
  readSiteCmsConfig,
} from "@/lib/siteCmsStore";

function HomeFallback() {
  return (
    <>
      <HomeHero />
      <HomeMetrics />
      <StrategicPartnershipBanner variant="home" />
      <HomeSectors />
      <HomePortfolio projects={SEEDED_PORTFOLIO_PROJECTS} />
      <HomeTracks />
      <HomeMethodology />
      <HomeCta />
    </>
  );
}

async function DynamicHomeSections() {
  await connection();
  const config = readSiteCmsConfig();
  const projects = await getPublishedPortfolioProjects(
    config.portfolioSection.maxItems
  );

  const renderSection = (id: SiteSectionId) => {
    switch (id) {
      case "hero":
        return <HomeHero key="hero" cms={config.hero} />;
      case "metrics":
        return <HomeMetrics key="metrics" />;
      case "partnership":
        return <StrategicPartnershipBanner key="partnership" variant="home" />;
      case "sectors":
        return <HomeSectors key="sectors" />;
      case "portfolio":
        return (
          <HomePortfolio
            key="portfolio"
            projects={projects}
            cms={config.portfolioSection}
          />
        );
      case "tracks":
        return <HomeTracks key="tracks" />;
      case "methodology":
        return <HomeMethodology key="methodology" />;
      case "cta":
        return <HomeCta key="cta" />;
      default:
        return null;
    }
  };

  return (
    <>
      {config.sections
        .filter((section) => section.visible)
        .map((section) => renderSection(section.id))}
    </>
  );
}

export default function HomePage() {
  return (
    <main dir="rtl" className="flex w-full flex-col bg-white">
      <Suspense fallback={<HomeFallback />}>
        <DynamicHomeSections />
      </Suspense>
    </main>
  );
}
