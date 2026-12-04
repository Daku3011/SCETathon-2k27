"use client";

import React from "react";
import dynamic from "next/dynamic";
import { useSeasonal } from "./SeasonalProvider";

const HeroWinterDecor = dynamic(() => import("./HeroWinterDecor"), {
  ssr: false,
});

const WinterSignalAccents = dynamic(() => import("./WinterSignalAccents"), {
  ssr: false,
});

const WinterWorkshop = dynamic(() => import("./WinterWorkshop"), {
  ssr: false,
});

const FooterWinterDecor = dynamic(() => import("./FooterWinterDecor"), {
  ssr: false,
});

export function HeroWinterGate() {
  const { active } = useSeasonal();
  return active ? <HeroWinterDecor /> : null;
}

export function WheelWinterGate() {
  const { active } = useSeasonal();
  return active ? <WinterSignalAccents /> : null;
}

export function ClosingWinterGate() {
  const { active } = useSeasonal();
  return active ? <WinterWorkshop /> : null;
}

export function FooterWinterGate() {
  const { active } = useSeasonal();
  return active ? <FooterWinterDecor /> : null;
}
