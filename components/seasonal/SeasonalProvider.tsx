"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
} from "react";
import {
  DEV_PREVIEW_STORAGE_KEY,
  msUntilNextKolkataMidnight,
  parseDevOverride,
  resolveSeasonalStatus,
  WINTER_SEASON_VALUE,
  type SeasonalStatus,
} from "@/lib/seasonal";

interface SeasonalContextValue extends SeasonalStatus {
  reducedMotion: boolean;
  snowPaused: boolean;
  toggleSnowPaused: () => void;
}

const DEFAULT_STATUS: SeasonalContextValue = {
  active: false,
  christmasDay: false,
  isDevOverride: false,
  reducedMotion: false,
  snowPaused: false,
  toggleSnowPaused: () => {},
};

const SeasonalContext = createContext<SeasonalContextValue>(DEFAULT_STATUS);

/**
 * Manages centralized "Winter Signal" activation in Asia/Kolkata without
 * interfering with the existing light/dark theme system (scet_theme / data-theme).
 */
export function SeasonalProvider({ children }: { children: React.ReactNode }) {
  const [status, setStatus] = useState<SeasonalStatus>({
    active: false,
    christmasDay: false,
    isDevOverride: false,
  });
  const [reducedMotion, setReducedMotion] = useState(false);
  const [snowPaused, setSnowPaused] = useState(false);

  const toggleSnowPaused = useCallback(() => {
    setSnowPaused((prev) => !prev);
  }, []);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => setReducedMotion(mq.matches);
    syncMotion();
    mq.addEventListener("change", syncMotion);

    let timerId: ReturnType<typeof setTimeout>;

    const syncSeason = () => {
      let devOverride = null;

      if (process.env.NODE_ENV === "development") {
        const search = window.location.search;
        const params = new URLSearchParams(search);
        const queryVal = params.get("winter")?.toLowerCase();

        if (queryVal === "clear" || queryVal === "auto") {
          sessionStorage.removeItem(DEV_PREVIEW_STORAGE_KEY);
        } else if (
          queryVal === "on" ||
          queryVal === "christmas" ||
          queryVal === "off" ||
          queryVal === "normal" ||
          queryVal === "dec25"
        ) {
          const normalized =
            queryVal === "christmas"
              ? "on"
              : queryVal === "normal"
              ? "off"
              : queryVal;
          sessionStorage.setItem(DEV_PREVIEW_STORAGE_KEY, normalized);
        }

        devOverride = parseDevOverride(
          search,
          sessionStorage.getItem(DEV_PREVIEW_STORAGE_KEY),
          process.env.NODE_ENV
        );
      }

      const nextStatus = resolveSeasonalStatus(
        new Date(),
        devOverride,
        process.env.NODE_ENV
      );
      setStatus(nextStatus);

      if (nextStatus.active) {
        document.documentElement.setAttribute(
          "data-season",
          WINTER_SEASON_VALUE
        );
      } else {
        document.documentElement.removeAttribute("data-season");
      }

      clearTimeout(timerId);
      timerId = setTimeout(syncSeason, msUntilNextKolkataMidnight());
    };

    const handleWake = () => {
      if (!document.hidden) syncSeason();
    };

    syncSeason();
    document.addEventListener("visibilitychange", handleWake);
    window.addEventListener("focus", handleWake);

    return () => {
      clearTimeout(timerId);
      mq.removeEventListener("change", syncMotion);
      document.removeEventListener("visibilitychange", handleWake);
      window.removeEventListener("focus", handleWake);
    };
  }, []);

  return (
    <SeasonalContext.Provider
      value={{
        ...status,
        reducedMotion,
        snowPaused,
        toggleSnowPaused,
      }}
    >
      {children}
    </SeasonalContext.Provider>
  );
}

export function useSeasonal() {
  return useContext(SeasonalContext);
}
