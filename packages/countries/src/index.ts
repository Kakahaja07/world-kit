import {
  COMPACT_COUNTRIES,
  CONTINENTS,
  CURRENCIES_LIST,
  type CompactCountry,
  LANGUAGES_LIST,
  TIMEZONES_LIST,
} from "@worldkit/data";
import type { Country } from "./types";

export * from "./types";

const weekStartMap: Record<number, Country["weekStart"]> = {
  0: "monday",
  1: "sunday",
  2: "saturday",
  3: "friday",
};

function inflateCountry(c: CompactCountry): Country {
  const curr = CURRENCIES_LIST[c.c] || { code: "", name: "", symbol: "" };
  const langs = c.l
    .map((idx) => LANGUAGES_LIST[idx]?.code || "")
    .filter(Boolean);
  const tzs = c.tz
    .map((idx) => TIMEZONES_LIST[idx]?.name || "")
    .filter(Boolean);

  return {
    id: c.i,
    iso2: c.i2,
    iso3: c.i3,
    numeric: c.num,
    name: c.n,
    nativeName: c.nn,
    capital: c.cap,
    continent: CONTINENTS[c.cont] || "",
    region: c.reg,
    subregion: c.subreg,
    currency: curr.code,
    currencyName: curr.name,
    currencySymbol: curr.symbol,
    languages: langs,
    phone: c.p,
    mobileLength: c.ml,
    timezones: tzs,
    emoji: c.e,
    postal: c.post,
    postalFormat: c.pf,
    driving: c.d === 0 ? "right" : "left",
    weekStart: weekStartMap[c.ws] || "monday",
  };
}

// O(1) Lookup Maps
const countryMapByIso2 = new Map<string, Country>();
const countryMapByIso3 = new Map<string, Country>();
const countryMapById = new Map<number, Country>();
const countryMapByName = new Map<string, Country>();

const allCountries: Country[] = COMPACT_COUNTRIES.map((c) => {
  const country = inflateCountry(c);
  countryMapByIso2.set(country.iso2.toUpperCase(), country);
  countryMapByIso3.set(country.iso3.toUpperCase(), country);
  countryMapById.set(country.id, country);
  countryMapByName.set(country.name.toLowerCase(), country);
  return country;
});

/**
 * Returns array of all supported countries.
 */
export function countries(): Country[] {
  return allCountries;
}

/**
 * O(1) Country lookup by ISO2 code, ISO3 code, or Numeric ID.
 */
export function country(query: string | number): Country | undefined {
  if (typeof query === "number") {
    return countryMapById.get(query);
  }
  const q = String(query).trim().toUpperCase();
  if (q.length === 2) {
    return countryMapByIso2.get(q);
  }
  if (q.length === 3) {
    return countryMapByIso3.get(q) || countryMapByIso2.get(q);
  }
  const numId = Number.parseInt(q, 10);
  if (!Number.isNaN(numId)) {
    return countryMapById.get(numId);
  }
  return countryByName(query);
}

/**
 * Country lookup by full country name (case-insensitive).
 */
export function countryByName(name: string): Country | undefined {
  if (!name) return undefined;
  return countryMapByName.get(name.trim().toLowerCase());
}

/**
 * Check if ISO2 or ISO3 country code exists.
 */
export function exists(code: string): boolean {
  if (!code) return false;
  const q = code.trim().toUpperCase();
  return countryMapByIso2.has(q) || countryMapByIso3.has(q);
}

// Names used in the documentation at worldkit.in

/** All 249 ISO 3166-1 countries and territories. */
export const getAllCountries = countries;

/** Country by ISO2, ISO3, numeric code or English name. */
export const getCountryByCode = country;

/** Countries whose name, native name or ISO code contains the query, best matches first. */
export function searchCountries(query: string): Country[] {
  const q = query?.trim().toLowerCase();
  if (!q) return [];
  const scored: { c: Country; score: number }[] = [];
  for (const c of allCountries) {
    const name = c.name.toLowerCase();
    let score = 0;
    if (c.iso2.toLowerCase() === q || c.iso3.toLowerCase() === q) score = 4;
    else if (name.startsWith(q)) score = 3;
    else if (name.includes(q)) score = 2;
    else if (c.nativeName.toLowerCase().includes(q)) score = 1;
    if (score) scored.push({ c, score });
  }
  return scored
    .sort((a, b) => b.score - a.score || a.c.name.localeCompare(b.c.name))
    .map((s) => s.c);
}

/** Countries on a continent ("Africa", "Antarctica", "Asia", "Europe", "North America", "Oceania", "South America"). */
export function getCountriesByContinent(continent: string): Country[] {
  const q = continent?.trim().toLowerCase();
  return allCountries.filter((c) => c.continent.toLowerCase() === q);
}
