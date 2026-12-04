"use client";

import React from "react";
import { useSeasonal } from "./SeasonalProvider";

/**
 * Thin, irregular snow-covered rim along the top boundary of SiteFooter,
 * accented with miniature static lime/coral/lilac status nodes.
 */
export function FooterSnow() {
  const { active } = useSeasonal();
  if (!active) return null;

  return (
    <div
      className="pointer-events-none select-none absolute top-0 left-0 right-0 -translate-y-[92%] h-3 overflow-hidden z-10"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 16"
        preserveAspectRatio="none"
        className="w-full h-full block"
        aria-hidden="true"
        focusable="false"
      >
        <path
          d="M0 16 L0 9 Q 85 3 180 8 T 360 7 Q 450 2 540 8 T 740 7 Q 850 1 960 8 T 1160 6 Q 1290 2 1440 8 L1440 16 Z"
          fill="var(--footer-snow)"
        />
        <path
          d="M0 9 Q 85 3 180 8 T 360 7 Q 450 2 540 8 T 740 7 Q 850 1 960 8 T 1160 6 Q 1290 2 1440 8"
          fill="none"
          stroke="var(--footer-snow-edge)"
          strokeWidth="1.2"
        />
      </svg>

      {/* Miniature static engineering signal nodes */}
      <div className="hidden sm:flex items-center gap-3 absolute right-8 md:right-14 bottom-1">
        <span className="w-1.5 h-1.5 rounded-full bg-lime opacity-85" />
        <span className="w-1.5 h-1.5 rounded-full bg-coral opacity-85" />
        <span className="w-1.5 h-1.5 rounded-full bg-lilac opacity-85" />
      </div>
    </div>
  );
}

export default FooterSnow;
