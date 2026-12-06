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
    <main dir="rtl" className="flex w-full flex-col bg-white">
      <HomeHero />
      <HomeMetrics />
      <StrategicPartnershipBanner variant="home" />
      <HomeSectors />
      <HomeTracks />
      <HomeMethodology />
      <HomeCta />
    </main>
  );
}
