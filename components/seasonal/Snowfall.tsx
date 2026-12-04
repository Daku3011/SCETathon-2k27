"use client";

import React, { useEffect, useRef, useState } from "react";
import { useSeasonal } from "./SeasonalProvider";

interface FlakeSpec {
  left: string;
  top: string;
  size: number;
  opacity: number;
  delay: string;
  duration: string;
  sway: string;
  tier: "mobile" | "tablet" | "desktop";
}

const DETERMINISTIC_FLAKES: FlakeSpec[] = [
  { left: "6%", top: "14%", size: 2, opacity: 0.34, delay: "0.0s", duration: "4.1s", sway: "8px", tier: "mobile" },
  { left: "14%", top: "42%", size: 3, opacity: 0.24, delay: "0.3s", duration: "4.5s", sway: "-7px", tier: "desktop" },
  { left: "21%", top: "24%", size: 2, opacity: 0.38, delay: "0.15s", duration: "3.9s", sway: "6px", tier: "mobile" },
  { left: "29%", top: "68%", size: 2, opacity: 0.22, delay: "0.4s", duration: "4.6s", sway: "-9px", tier: "tablet" },
  { left: "35%", top: "18%", size: 3, opacity: 0.28, delay: "0.25s", duration: "4.2s", sway: "7px", tier: "mobile" },
  { left: "42%", top: "54%", size: 2, opacity: 0.20, delay: "0.5s", duration: "4.7s", sway: "-6px", tier: "desktop" },
  { left: "48%", top: "30%", size: 4, opacity: 0.30, delay: "0.1s", duration: "4.0s", sway: "9px", tier: "tablet" },
  { left: "54%", top: "74%", size: 2, opacity: 0.24, delay: "0.35s", duration: "4.4s", sway: "-8px", tier: "mobile" },
  { left: "60%", top: "12%", size: 3, opacity: 0.36, delay: "0.2s", duration: "4.3s", sway: "5px", tier: "desktop" },
  { left: "66%", top: "46%", size: 2, opacity: 0.25, delay: "0.45s", duration: "4.5s", sway: "-7px", tier: "mobile" },
  { left: "72%", top: "22%", size: 3, opacity: 0.32, delay: "0.12s", duration: "4.1s", sway: "8px", tier: "tablet" },
  { left: "77%", top: "64%", size: 2, opacity: 0.18, delay: "0.55s", duration: "4.6s", sway: "-5px", tier: "desktop" },
  { left: "82%", top: "34%", size: 4, opacity: 0.28, delay: "0.28s", duration: "4.2s", sway: "6px", tier: "mobile" },
  { left: "88%", top: "16%", size: 2, opacity: 0.35, delay: "0.08s", duration: "3.8s", sway: "-6px", tier: "tablet" },
  { left: "92%", top: "56%", size: 3, opacity: 0.26, delay: "0.38s", duration: "4.4s", sway: "7px", tier: "mobile" },
  { left: "11%", top: "78%", size: 2, opacity: 0.22, delay: "0.48s", duration: "4.5s", sway: "-8px", tier: "desktop" },
  { left: "25%", top: "48%", size: 3, opacity: 0.19, delay: "0.22s", duration: "4.3s", sway: "5px", tier: "desktop" },
  { left: "39%", top: "82%", size: 2, opacity: 0.27, delay: "0.32s", duration: "4.1s", sway: "-7px", tier: "tablet" },
  { left: "57%", top: "38%", size: 2, opacity: 0.21, delay: "0.18s", duration: "4.6s", sway: "9px", tier: "desktop" },
  { left: "70%", top: "80%", size: 3, opacity: 0.29, delay: "0.42s", duration: "4.2s", sway: "-6px", tier: "mobile" },
  { left: "85%", top: "70%", size: 2, opacity: 0.23, delay: "0.52s", duration: "4.5s", sway: "6px", tier: "tablet" },
  { left: "95%", top: "30%", size: 2, opacity: 0.25, delay: "0.16s", duration: "4.0s", sway: "-5px", tier: "desktop" },
];

/**
 * Sparse deterministic atmospheric snowfall scoped to decorative regions
 * (hero / footer). Settles quietly within <5s and honors reduced motion.
 */
export function Snowfall({ variant = "hero" }: { variant?: "hero" | "footer" }) {
  const { active, reducedMotion, snowPaused } = useSeasonal();
  const containerRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]) setInView(entries[0].isIntersecting);
      },
      { threshold: 0.05 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [active]);

  if (!active) return null;

  const list =
    variant === "footer" ? DETERMINISTIC_FLAKES.slice(0, 10) : DETERMINISTIC_FLAKES;

  const shouldAnimate = !reducedMotion && !snowPaused && inView;

  return (
    <div
      ref={containerRef}
      className="pointer-events-none select-none absolute inset-0 overflow-hidden z-[2]"
      aria-hidden="true"
    >
      {list.map((flake, idx) => {
        const visibilityClass =
          flake.tier === "mobile"
            ? "block"
            : flake.tier === "tablet"
            ? "hidden sm:block"
            : "hidden lg:block";

        const style = {
          left: flake.left,
          top: flake.top,
          width: `${flake.size}px`,
          height: `${flake.size}px`,
          "--flake-opacity": flake.opacity,
          "--flake-delay": flake.delay,
          "--flake-duration": flake.duration,
          "--flake-sway": flake.sway,
        } as React.CSSProperties;

        return (
          <span
            key={idx}
            style={style}
            className={`absolute rounded-full winter-flake ${visibilityClass} ${
              shouldAnimate ? "winter-flake-animate" : "winter-flake-paused"
            }`}
          />
        );
      })}
    </div>
  );
}

export default Snowfall;
