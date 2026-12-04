export const SEASON_TIMEZONE = "Asia/Kolkata";
export const WINTER_SEASON_VALUE = "winter";
export const DEV_PREVIEW_STORAGE_KEY = "scet_winter_preview";

/**
 * Independent emergency disable flag. Set NEXT_PUBLIC_DISABLE_WINTER_SIGNAL=1
 * (or flip this constant to true) to turn off all seasonal features immediately.
 */
export const WINTER_SIGNAL_DISABLED =
  process.env.NEXT_PUBLIC_DISABLE_WINTER_SIGNAL === "1";

export type DevSeasonalOverride = "on" | "off" | "dec25" | null;

export interface KolkataCalendarParts {
  year: number;
  month: number;
  day: number;
  hour: number;
  minute: number;
  second: number;
}

export interface SeasonalStatus {
  active: boolean;
  christmasDay: boolean;
  isDevOverride: boolean;
}

const kolkataFormatter = new Intl.DateTimeFormat("en-US", {
  timeZone: SEASON_TIMEZONE,
  year: "numeric",
  month: "numeric",
  day: "numeric",
  hour: "numeric",
  minute: "numeric",
  second: "numeric",
  hour12: false,
});

/**
 * Extracts year, month, day, and wall-clock time in Asia/Kolkata regardless
 * of the host or visitor's local timezone.
 */
export function getKolkataCalendarParts(
  date: Date = new Date()
): KolkataCalendarParts {
  const parts = kolkataFormatter.formatToParts(date);
  let year = 0;
  let month = 0;
  let day = 0;
  let hour = 0;
  let minute = 0;
  let second = 0;

  for (const part of parts) {
    if (part.type === "year") year = Number.parseInt(part.value, 10);
    else if (part.type === "month") month = Number.parseInt(part.value, 10);
    else if (part.type === "day") day = Number.parseInt(part.value, 10);
    else if (part.type === "hour") hour = Number.parseInt(part.value, 10) % 24;
    else if (part.type === "minute") minute = Number.parseInt(part.value, 10);
    else if (part.type === "second") second = Number.parseInt(part.value, 10);
  }

  return { year, month, day, hour, minute, second };
}

/**
 * Returns true from December 1 (00:00:00) through December 26 (23:59:59)
 * in Asia/Kolkata for any year. Automatically returns false from December 27.
 */
export function isChristmasSeason(date: Date = new Date()): boolean {
  if (WINTER_SIGNAL_DISABLED) return false;
  const { month, day } = getKolkataCalendarParts(date);
  return month === 12 && day >= 1 && day <= 26;
}

/**
 * Returns true exclusively on December 25 in Asia/Kolkata.
 */
export function isChristmasDay(date: Date = new Date()): boolean {
  if (WINTER_SIGNAL_DISABLED) return false;
  const { month, day } = getKolkataCalendarParts(date);
  return month === 12 && day === 25;
}

/**
 * Returns milliseconds remaining until the next 00:00:00 in Asia/Kolkata
 * (plus a 250ms buffer so re-evaluation lands cleanly on the new day).
 */
export function msUntilNextKolkataMidnight(date: Date = new Date()): number {
  const { hour, minute, second } = getKolkataCalendarParts(date);
  const elapsedSeconds = hour * 3600 + minute * 60 + second;
  const remainingSeconds = Math.max(1, 86400 - elapsedSeconds);
  return remainingSeconds * 1000 + 250;
}

/**
 * Parses a development-only preview override from query string or storage.
 * Always returns null in production builds so public users cannot trigger overrides.
 */
export function parseDevOverride(
  search?: string,
  storedValue?: string | null,
  nodeEnv: string | undefined = process.env.NODE_ENV
): DevSeasonalOverride {
  if (nodeEnv !== "development") return null;

  if (search) {
    const params = new URLSearchParams(search);
    const param = params.get("winter")?.toLowerCase();
    if (param === "on" || param === "christmas") return "on";
    if (param === "off" || param === "normal") return "off";
    if (param === "dec25") return "dec25";
  }

  if (storedValue === "on" || storedValue === "off" || storedValue === "dec25") {
    return storedValue;
  }

  return null;
}

/**
 * Resolves the effective seasonal status, honoring emergency disable first,
 * dev-only overrides second (only in development), and Asia/Kolkata calendar otherwise.
 */
export function resolveSeasonalStatus(
  date: Date = new Date(),
  override: DevSeasonalOverride = null,
  nodeEnv: string | undefined = process.env.NODE_ENV
): SeasonalStatus {
  if (WINTER_SIGNAL_DISABLED) {
    return { active: false, christmasDay: false, isDevOverride: false };
  }

  if (nodeEnv === "development" && override) {
    if (override === "off") {
      return { active: false, christmasDay: false, isDevOverride: true };
    }
    if (override === "dec25") {
      return { active: true, christmasDay: true, isDevOverride: true };
    }
    return { active: true, christmasDay: false, isDevOverride: true };
  }

  return {
    active: isChristmasSeason(date),
    christmasDay: isChristmasDay(date),
    isDevOverride: false,
  };
}
