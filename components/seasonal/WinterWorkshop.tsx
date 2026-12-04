"use client";

import React from "react";
import { useSeasonal } from "./SeasonalProvider";

/**
 * Compact geometric Winter Workshop scene for the bottom of the homepage
 * (ClosingCampaign -> SiteFooter transition).
 * Features two geometric snowmen, pine trees, coral/lime accents, and a laptop/circuit detail.
 */
export function WinterWorkshop() {
  const { active } = useSeasonal();
  if (!active) return null;

  return (
    <div
      className="pointer-events-none select-none absolute right-3 sm:right-8 md:right-14 bottom-0 z-10 w-[132px] sm:w-[176px] md:w-[224px]"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 260 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto block"
        aria-hidden="true"
        focusable="false"
      >
        {/* Subtle snow ground drift */}
        <path
          d="M6 118 Q 56 108 124 113 T 254 114 L254 120 L6 120 Z"
          fill="var(--footer-snow)"
          stroke="var(--workshop-stroke)"
          strokeWidth="1"
        />

        {/* Geometric Pine Tree 1 (left) */}
        <g>
          <rect x="28" y="98" width="5" height="16" fill="#171915" />
          <polygon
            points="30.5,42 12,80 49,80"
            fill="var(--workshop-pine)"
            stroke="var(--workshop-stroke)"
            strokeWidth="1.2"
          />
          <polygon
            points="30.5,60 8,100 53,100"
            fill="var(--workshop-pine)"
            stroke="var(--workshop-stroke)"
            strokeWidth="1.2"
          />
          {/* Snow cap */}
          <polygon points="30.5,42 23,56 38,56" fill="var(--footer-snow)" />
        </g>

        {/* Geometric Pine Tree 2 (far right) */}
        <g>
          <rect x="224" y="102" width="4" height="13" fill="#171915" />
          <polygon
            points="226,56 211,86 241,86"
            fill="var(--workshop-pine)"
            stroke="var(--workshop-stroke)"
            strokeWidth="1.2"
          />
          <polygon
            points="226,72 207,104 245,104"
            fill="var(--workshop-pine)"
            stroke="var(--workshop-stroke)"
            strokeWidth="1.2"
          />
          <polygon points="226,56 220,68 232,68" fill="var(--footer-snow)" />
        </g>

        {/* Geometric Pine Tree 3 (small background) */}
        <polygon
          points="196,74 185,106 207,106"
          fill="var(--workshop-pine)"
          stroke="var(--workshop-stroke)"
          strokeWidth="1"
          opacity="0.88"
        />

        {/* Main Geometric Snowman (center-left) */}
        <g>
          {/* Base & torso */}
          <circle
            cx="92"
            cy="94"
            r="19"
            fill="var(--workshop-body)"
            stroke="var(--workshop-stroke)"
            strokeWidth="1.5"
          />
          <circle
            cx="92"
            cy="68"
            r="14"
            fill="var(--workshop-body)"
            stroke="var(--workshop-stroke)"
            strokeWidth="1.5"
          />
          {/* Head */}
          <circle
            cx="92"
            cy="47"
            r="10.5"
            fill="var(--workshop-body)"
            stroke="var(--workshop-stroke)"
            strokeWidth="1.5"
          />
          {/* Tech visor / eyes */}
          <rect x="85" y="43.5" width="14" height="4.5" rx="1.5" fill="#171915" />
          <circle cx="89" cy="45.8" r="1" fill="#d8ff50" />
          <circle cx="95" cy="45.8" r="1" fill="#d8ff50" />
          {/* Geometric carrot nose */}
          <polygon points="92,49 99,51 92,52.5" fill="#ff7358" />
          {/* Coral scarf */}
          <rect
            x="81"
            y="55"
            width="22"
            height="4.5"
            rx="1"
            fill="#ff7358"
            stroke="#171915"
            strokeWidth="1"
          />
          <polygon
            points="97,59 102,59 105,71 99,71"
            fill="#ff7358"
            stroke="#171915"
            strokeWidth="1"
          />
          {/* Torso telemetry buttons */}
          <circle cx="92" cy="67" r="1.4" fill="#171915" />
          <circle cx="92" cy="73" r="1.4" fill="#171915" />
        </g>

        {/* Engineering detail: Laptop & circuit trace on workbench crate */}
        <g>
          <rect
            x="116"
            y="95"
            width="28"
            height="19"
            fill="#171915"
            stroke="var(--workshop-tech)"
            strokeWidth="1.2"
          />
          {/* Open laptop screen */}
          <polygon
            points="120,95 123,80 142,80 139,95"
            fill="#191b16"
            stroke="#d8ff50"
            strokeWidth="1.2"
          />
          {/* Code / circuit trace lines on laptop */}
          <line x1="125" y1="85" x2="137" y2="85" stroke="#d8ff50" strokeWidth="1.2" />
          <line x1="124" y1="89" x2="133" y2="89" stroke="#a9d5e8" strokeWidth="1" />
          {/* Circuit node */}
          <circle cx="130" cy="104" r="2" fill="#d8ff50" />
          <path d="M120 104 H128 M132 104 H140" stroke="#a9d5e8" strokeWidth="1" />
        </g>

        {/* Smaller Companion Snowman (right of workbench) */}
        <g>
          <circle
            cx="164"
            cy="100"
            r="13"
            fill="var(--workshop-body)"
            stroke="var(--workshop-stroke)"
            strokeWidth="1.4"
          />
          <circle
            cx="164"
            cy="80"
            r="9.5"
            fill="var(--workshop-body)"
            stroke="var(--workshop-stroke)"
            strokeWidth="1.4"
          />
          {/* Lime beanie / antenna cap */}
          <path
            d="M155 76 C156 69, 172 69, 173 76 Z"
            fill="#d8ff50"
            stroke="#171915"
            strokeWidth="1"
          />
          <circle cx="164" cy="68" r="2" fill="#171915" />
          {/* Eyes & smile */}
          <circle cx="161" cy="79" r="1.2" fill="#171915" />
          <circle cx="167" cy="79" r="1.2" fill="#171915" />
          <rect x="160.5" y="83" width="7" height="1.4" rx="0.7" fill="#171915" />
        </g>
      </svg>
    </div>
  );
}

export default WinterWorkshop;
