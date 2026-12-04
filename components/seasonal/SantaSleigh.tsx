"use client";

import React from "react";
import { useSeasonal } from "./SeasonalProvider";

/**
 * Minimalist geometric SVG silhouette of Santa's sleigh and three reindeer
 * flying along a subtle technical trajectory in the upper-right hero background.
 */
export function SantaSleigh() {
  const { active, reducedMotion } = useSeasonal();
  if (!active) return null;

  return (
    <div
      className={`pointer-events-none select-none absolute right-2 sm:right-6 lg:right-[3%] top-12 sm:top-4 z-[1] w-[128px] sm:w-[220px] lg:w-[270px] ${
        reducedMotion ? "" : "santa-flight-animate"
      }`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 320 96"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto overflow-visible"
        aria-hidden="true"
        focusable="false"
      >
        {/* Dotted technical flight trajectory */}
        <path
          d="M8 78 Q 112 52 212 38 T 308 22"
          stroke="var(--sleigh-trail)"
          strokeWidth="1.2"
          strokeDasharray="3 6"
          fill="none"
        />

        {/* Trajectory origin marker */}
        <circle cx="8" cy="78" r="2" fill="var(--sleigh-trail)" />

        {/* Minimalist geometric sleigh (rear) */}
        <g fill="var(--sleigh-ink)" stroke="var(--sleigh-ink)" strokeWidth="1">
          {/* Sleigh runner */}
          <path
            d="M44 65 L92 65 C98 65 101 61 99 57"
            fill="none"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <line x1="56" y1="60" x2="56" y2="65" strokeWidth="1.5" />
          <line x1="82" y1="60" x2="82" y2="65" strokeWidth="1.5" />
          {/* Sleigh hull */}
          <path d="M46 47 L56 60 L88 60 L96 49 L81 49 L76 53 L56 53 L50 45 Z" />
          {/* Pilot silhouette */}
          <circle cx="64" cy="43" r="4.5" />
          <path d="M58 53 L61 46 L68 46 L71 53 Z" />
          {/* Subtle telemetry antenna node */}
          <circle cx="96" cy="46" r="1.4" fill="var(--ice-blue)" stroke="none" />
        </g>

        {/* Tow harness line */}
        <path
          d="M95 51 L262 31"
          stroke="var(--sleigh-trail)"
          strokeWidth="0.9"
          strokeDasharray="2 3"
        />

        {/* 3 geometric reindeer silhouettes in ascending formation */}
        {[
          { x: 148, y: 42, scale: 0.92 },
          { x: 204, y: 34, scale: 0.96 },
          { x: 262, y: 26, scale: 1 },
        ].map((deer, idx) => (
          <g
            key={idx}
            transform={`translate(${deer.x}, ${deer.y}) scale(${deer.scale})`}
            fill="var(--sleigh-ink)"
          >
            {/* Torso */}
            <polygon points="0,6 18,3 22,8 4,11" />
            {/* Neck & head */}
            <polygon points="17,4 24,-3 29,-2 26,2 21,7" />
            {/* Geometric antlers */}
            <path
              d="M24 -3 L22 -9 M24 -6 L27 -8 M26 -2 L29 -7"
              stroke="var(--sleigh-ink)"
              strokeWidth="1.2"
              strokeLinecap="round"
              fill="none"
            />
            {/* Striding legs */}
            <path
              d="M4 10 L-1 18 M8 10 L11 17 M16 8 L14 16 M20 7 L25 14"
              stroke="var(--sleigh-ink)"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
            {/* Lead reindeer beacon */}
            {idx === 2 && (
              <circle cx="30" cy="-1" r="1.8" fill="#ff7358" opacity="0.85" />
            )}
          </g>
        ))}
      </svg>
    </div>
  );
}

export default SantaSleigh;
