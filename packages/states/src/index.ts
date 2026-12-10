import { STATES_LIST, type StateData } from "@worldkit/data";

export interface State {
  /** ISO 3166-2 code without the country prefix: "KA" for IN-KA. */
  code: string;
  name: string;
  /** ISO2 of the country. */
  country: string;
  /** Kind of subdivision as ISO names it: "State", "Province", "Union territory"… */
  type?: string;
  /** Code of the subdivision this one belongs to, e.g. "ENG" for Camden (GB-CMD). */
  parent?: string;
}

const byCountry = new Map<string, StateData[]>();
for (const s of STATES_LIST) {
  const list = byCountry.get(s.country);
  if (list) list.push(s);
  else byCountry.set(s.country, [s]);
}

/**
 * Every ISO 3166-2 subdivision of a country, at all levels
 * (for GB: England, Scotland, Wales, Northern Ireland and their councils).
 */
export function subdivisions(countryIso2: string): State[] {
  if (!countryIso2) return [];
  return byCountry.get(countryIso2.trim().toUpperCase()) ?? [];
}

/**
 * First-level subdivisions of a country: states, provinces, regions
 * (e.g. "IN" -> 28 states and 8 union territories). Without a country, all first-level subdivisions.
 */
export function states(countryIso2?: string): State[] {
  const list = countryIso2 ? subdivisions(countryIso2) : STATES_LIST;
  return list.filter((s) => !s.parent);
}

/**
 * Lookup a subdivision of a country by its code ("KA" or "IN-KA") or English name.
 */
export function state(
  countryIso2: string,
  stateCodeOrName: string,
): State | undefined {
  if (!countryIso2 || !stateCodeOrName) return undefined;
  const iso2 = countryIso2.trim().toUpperCase();
  let query = stateCodeOrName.trim().toLowerCase();
  if (query.startsWith(`${iso2.toLowerCase()}-`)) query = query.slice(3);
  return subdivisions(iso2).find(
    (s) => s.code.toLowerCase() === query || s.name.toLowerCase() === query,
  );
}

// Names used in the documentation at worldkit.in

/** States, provinces and regions of a country. */
export function getStatesByCountry(countryIso2: string): State[] {
  return countryIso2 ? states(countryIso2) : [];
}

/** State by its ISO 3166-2 style code, e.g. "IN-KA". */
export function getStateByCode(code: string): State | undefined {
  const match = (code ?? "")
    .trim()
    .toUpperCase()
    .match(/^([A-Z]{2})-([A-Z0-9]{1,3})$/);
  return match ? state(match[1], match[2]) : undefined;
}
