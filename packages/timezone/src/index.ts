import { country } from "@worldkit/countries";
import { TIMEZONES_LIST } from "@worldkit/data";

const tzMap = new Map<string, string>();

for (const tz of TIMEZONES_LIST) {
  tzMap.set(tz.name.toLowerCase(), tz.offset);
}

/**
 * Get timezones for given country ISO2 (e.g. "IN" -> ["Asia/Kolkata"]).
 */
export function timezones(countryIso2: string): string[] {
  const c = country(countryIso2);
  return c ? c.timezones : [];
}

/**
 * Get UTC offset string for IANA timezone name (e.g. "Asia/Kolkata" -> "+05:30").
 */
export function utcOffset(timezoneName: string): string {
  if (!timezoneName) return "+00:00";
  return tzMap.get(timezoneName.trim().toLowerCase()) || "+00:00";
}
