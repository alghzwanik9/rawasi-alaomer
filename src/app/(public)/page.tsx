import React from "react";
import { HomeHero } from "@/components/public/HomeHero";
import { HomeMetrics } from "@/components/public/HomeMetrics";
import { StrategicPartnershipBanner } from "@/components/public/StrategicPartnershipBanner";
import { HomeTracks } from "@/components/public/HomeTracks";
import { HomeSectors } from "@/components/public/HomeSectors";
import { HomeMethodology } from "@/components/public/HomeMethodology";
import { HomeCta } from "@/components/public/HomeCta";

export default function HomePage() {
  return (
    <main className="w-full bg-white flex flex-col font-arabic">
      {/* 1. Hero Section */}
      <HomeHero />

      {/* 2. Startup Authority Metrics Bar */}
      <HomeMetrics />

      {/* 3. Strategic Partnership Trust Banner */}
      <StrategicPartnershipBanner variant="home" />

      {/* 4. The 6 Official Services Grid */}
      <HomeSectors />

      {/* 5. Dual-Track Gateway */}
      <HomeTracks />

      {/* 6. 5-Stage Execution Methodology */}
      <HomeMethodology />

      {/* 7. Call to Action Banner */}
      <HomeCta />
    </main>
  );
}
