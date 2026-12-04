"use client";

import React from "react";
import { useSeasonal } from "./SeasonalProvider";

/**
 * Compact monospace seasonal edition badge placed in the hero headroom.
 * Displays a Christmas Day micro-greeting exclusively on Dec 25 (Asia/Kolkata).
 */
export function SeasonalLabel() {
  const { active, christmasDay } = useSeasonal();
  if (!active) return null;

  return (
    // <div className="seasonal-label-enter absolute top-2.5 md:top-4 left-0 z-20 inline-flex items-center gap-2 max-w-full border border-[var(--frost-line)] bg-surface/95 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.13em] text-paper">
    //   <svg
    //     width="12"
    //     height="12"
    //     viewBox="0 0 24 24"
    //     fill="none"
    //     stroke="var(--ice-blue)"
    //     strokeWidth="2"
    //     strokeLinecap="square"
    //     className="shrink-0"
    //     aria-hidden="true"
    //     focusable="false"
    //   >
    //     <line x1="12" y1="2" x2="12" y2="22" />
    //     <line x1="3.34" y1="7" x2="20.66" y2="17" />
    //     <line x1="20.66" y1="7" x2="3.34" y2="17" />
    //     <circle cx="12" cy="12" r="2" />
    //   </svg>
    //   <span className="truncate">
    //     SCETATHON 2.0 · CHRISTMAS EDITION
    //     {christmasDay && (
    //       <span className="text-lime font-bold ml-2">
    //         · Merry Christmas, innovators.
    //       </span>
    //     )}
    //   </span>
    // </div>
    <></>
  );
}

export default SeasonalLabel;
