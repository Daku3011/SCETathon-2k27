"use client";

import React from "react";
import { FooterSnow } from "./FooterSnow";
import { Snowfall } from "./Snowfall";

/**
 * Combined footer seasonal layer (snow trim + sparse ambient drift).
 * Loaded lazily only during the active Christmas season.
 */
export function FooterWinterDecor() {
  return (
    <>
      <FooterSnow />
      <Snowfall variant="footer" />
    </>
  );
}

export default FooterWinterDecor;
