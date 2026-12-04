"use client";

import React from "react";
import { useSeasonal } from "./SeasonalProvider";

const ORBITAL_CRYSTALS = [
  { posClass: "top-[7%] left-[8%]", color: "var(--ice-blue)", size: 16 },
  { posClass: "top-[10%] right-[12%]", color: "var(--winter-lilac)", size: 14 },
  { posClass: "bottom-[14%] left-[9%]", color: "var(--frost-white)", size: 14 },
  { posClass: "top-[54%] right-[3%]", color: "var(--ice-blue)", size: 12 },
];

/**
 * Four small static six-point snow-crystal satellite accents placed around the
 * outer perimeter of SignalWheel without touching its core or hover target.
 */
export function WinterSignalAccents() {
  const { active } = useSeasonal();
  if (!active) return null;

  return (
    <div
      className="pointer-events-none select-none absolute inset-0"
      aria-hidden="true"
    >
      {ORBITAL_CRYSTALS.map((crystal, idx) => (
        <svg
          key={idx}
          width={crystal.size}
          height={crystal.size}
          viewBox="0 0 24 24"
          fill="none"
          stroke={crystal.color}
          strokeWidth="1.5"
          strokeLinecap="square"
          className={`absolute opacity-60 ${crystal.posClass}`}
          aria-hidden="true"
          focusable="false"
        >
          <line x1="12" y1="2" x2="12" y2="22" />
          <line x1="3.34" y1="7" x2="20.66" y2="17" />
          <line x1="20.66" y1="7" x2="3.34" y2="17" />
          <circle cx="12" cy="12" r="2.2" />
        </svg>
      ))}
    </div>
  );
}

export default WinterSignalAccents;
