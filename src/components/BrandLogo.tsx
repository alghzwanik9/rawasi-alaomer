import React from "react";
import Link from "next/link";

interface BrandLogoProps {
  className?: string;
  showSubtitle?: boolean;
  inverted?: boolean;
  href?: string;
}

export function BrandLogo({
  className = "h-10 w-auto",
  showSubtitle = true,
  inverted = false,
  href = "/",
}: BrandLogoProps) {
  const primaryColor = inverted ? "#FFFFFF" : "#163063";
  const subtitleColor = inverted ? "#E2ECF5" : "#475569";

  // 4 rising upright/straight architectural towers
  const pillarColors = inverted
    ? ["#FFFFFF", "#D8E9FA", "#8CC8EB", "#5AC4D8"]
    : ["#163063", "#2360A5", "#3488C4", "#47A3B8"];
  const arcColor = inverted ? "#5AC4D8" : "#47A3B8";

  return (
    <Link
      href={href}
      className={`inline-flex items-center gap-3 select-none group transition-opacity hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3488C4] rounded-lg ${className}`}
      aria-label="رواسي العمر"
    >
      {/* Signature 4-Pillar Upright Architectural Emblem + Teal Horizon Arc */}
      <svg
        className="h-full w-auto shrink-0"
        viewBox="0 0 56 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Pillar 1: Deep Royal Navy (Foundation Tower) */}
        <polygon
          points="7,41.0 7,23.0 13.5,19.5 13.5,39.6"
          fill={pillarColors[0]}
        />
        {/* Pillar 2: Corporate Blue (Rising Tower) */}
        <polygon
          points="17.5,38.9 17.5,14.5 24.2,11.0 24.2,38.2"
          fill={pillarColors[1]}
        />
        {/* Pillar 3: Sky Cerulean (Apex Spire) */}
        <polygon
          points="28.2,38.2 28.2,6.5 35.0,3.0 35.0,38.6"
          fill={pillarColors[2]}
        />
        {/* Pillar 4: Turquoise Teal (Sustainability Tower) */}
        <polygon
          points="39.0,39.4 39.0,17.5 45.8,14.0 45.8,40.9"
          fill={pillarColors[3]}
        />
        {/* Curved Turquoise-Teal Architectural Horizon Arc */}
        <path
          d="M3 45.2 C 16.5 39.6, 39.5 39.6, 53 45.2"
          stroke={arcColor}
          strokeWidth="2.6"
          strokeLinecap="round"
        />
      </svg>

      {/* Typography */}
      <div className="flex flex-col text-right leading-none">
        <span
          className="text-lg md:text-xl font-bold tracking-tight font-sans"
          style={{ color: primaryColor }}
        >
          رواسي العمر
        </span>
        {showSubtitle && (
          <span
            className="text-[10px] md:text-[11px] font-medium tracking-normal mt-1 font-sans"
            style={{ color: subtitleColor }}
          >
            للتطوير والاستدامة المؤسسية
          </span>
        )}
      </div>
    </Link>
  );
}

export default BrandLogo;
