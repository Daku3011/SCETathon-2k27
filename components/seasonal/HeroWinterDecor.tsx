"use client";

import React from "react";
import { SeasonalLabel } from "./SeasonalLabel";
import { SantaSleigh } from "./SantaSleigh";
import { Snowfall } from "./Snowfall";

/**
 * Combined hero seasonal artwork layer (edition label, sleigh flight, and hero snowfall).
 * Loaded lazily only during the active Christmas season.
 */
export function HeroWinterDecor() {
  return (
    <>
      <Snowfall variant="hero" />
      <SantaSleigh />
      <div className="w-[min(100%-34px,1400px)] md:w-[min(100%-80px,1400px)] mx-auto relative pointer-events-none">
        <div className="pointer-events-auto">
          <SeasonalLabel />
        </div>
      </div>
    </>
  );
}

export default HeroWinterDecor;
