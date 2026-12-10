import { country } from "@worldkit/countries";
import { TIMEZONES_LIST } from "@worldkit/data";

/**
 * Get timezones for given country ISO2 (e.g. "IN" -> ["Asia/Kolkata"]).
 */
export function timezones(countryIso2: string): string[] {
  const c = country(countryIso2);
  return c ? c.timezones : [];
}

/**
 * UTC offset of an IANA time zone at a given moment, daylight saving included
 * (e.g. "America/New_York" -> "-05:00" in January, "-04:00" in July).
 * Returns "" for a name that is not a time zone.
 */
export function utcOffset(timezoneName: string, at: Date = new Date()): string {
  if (!timezoneName) return "";
  let part: string | undefined;
  try {
    part = new Intl.DateTimeFormat("en-US", {
      timeZone: timezoneName.trim(),
      timeZoneName: "longOffset",
    })
      .formatToParts(at)
      .find((p) => p.type === "timeZoneName")?.value;
  } catch {
    return "";
  }
  // "GMT" alone means UTC; otherwise "GMT+05:30"
  if (part === "GMT") return "+00:00";
  return part?.match(/[+-]\d{2}:\d{2}/)?.[0] ?? "";
}

/**
 * Standard (non-daylight-saving) offset and country for each IANA time zone.
 */
export function timezoneInfo(timezoneName: string) {
  const q = timezoneName.trim().toLowerCase();
  return TIMEZONES_LIST.find((tz) => tz.name.toLowerCase() === q);
}

// Names used in the documentation at worldkit.in

/** Time zones of a country with their standard offsets. */
export function getTimezonesByCountry(countryIso2: string) {
  return timezones(countryIso2)
    .map((name) => timezoneInfo(name))
    .filter((tz): tz is NonNullable<typeof tz> => Boolean(tz));
}

/** Current local time in a time zone as "HH:mm" (24-hour), or "" for an unknown zone. */
export function getCurrentTime(
  timezoneName: string,
  at: Date = new Date(),
): string {
  try {
    return new Intl.DateTimeFormat("en-GB", {
      timeZone: timezoneName.trim(),
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23",
    }).format(at);
  } catch {
    return "";
  }
}
