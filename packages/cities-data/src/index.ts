import { CITY_COUNTRIES } from "./countries.generated.js";

/**
 * Every city and town of 1,000+ people (GeoNames, CC BY 4.0), one country file
 * at a time. Country files live in ../countries/<ISO2>.mjs and load on first use.
 */

export interface City {
  /** GeoNames ID. */
  id: number;
  name: string;
  /** ISO2 of the country. */
  country: string;
  /** ISO 3166-2 code of the state without the country prefix, e.g. "MH". Absent if unknown. */
  state?: string;
  lat: number;
  lng: number;
  population: number;
  /** IANA time zone, e.g. "Asia/Kolkata". */
  timezone: string;
}

type Row = [
  id: number,
  name: string,
  state: string,
  lat: number,
  lng: number,
  population: number,
  timezone: number,
];
interface CountryFile {
  timezones: string[];
  rows: Row[];
}

const cache = new Map<string, Promise<City[]>>();

/**
 * Every city and town of 1,000+ people in a country, largest first.
 * Returns [] for a country without data.
 */
export function loadCities(countryIso2: string): Promise<City[]> {
  const iso2 = countryIso2?.trim().toUpperCase() ?? "";
  if (!CITY_COUNTRIES[iso2]) return Promise.resolve([]);
  let pending = cache.get(iso2);
  if (!pending) {
    pending = (async () => {
      const file: CountryFile = (await import(`../countries/${iso2}.mjs`))
        .default;
      return file.rows.map(([id, name, state, lat, lng, population, tz]) => ({
        id,
        name,
        country: iso2,
        ...(state ? { state } : {}),
        lat,
        lng,
        population,
        timezone: file.timezones[tz],
      }));
    })();
    // A failed load shouldn't stick: let the next call retry
    pending.catch(() => cache.delete(iso2));
    cache.set(iso2, pending);
  }
  return pending;
}

/** Cities of a country whose name starts with the query (case- and accent-insensitive), largest first. */
export async function searchCities(
  query: string,
  countryIso2: string,
  limit = 20,
): Promise<City[]> {
  const q = fold(query ?? "");
  if (!q) return [];
  const out: City[] = [];
  for (const c of await loadCities(countryIso2)) {
    if (fold(c.name).startsWith(q)) {
      out.push(c);
      if (out.length >= limit) break;
    }
  }
  return out;
}

/** The city or town in a country closest to a point (great-circle distance). */
export async function findNearestCity(
  lat: number,
  lng: number,
  countryIso2: string,
): Promise<City | undefined> {
  const rad = Math.PI / 180;
  let best: City | undefined;
  let bestDistance = Number.POSITIVE_INFINITY;
  for (const c of await loadCities(countryIso2)) {
    const h =
      Math.sin(((c.lat - lat) * rad) / 2) ** 2 +
      Math.cos(lat * rad) *
        Math.cos(c.lat * rad) *
        Math.sin(((c.lng - lng) * rad) / 2) ** 2;
    if (h < bestDistance) {
      bestDistance = h;
      best = c;
    }
  }
  return best;
}

/** True if city data exists for the country. */
export function hasCityData(countryIso2: string): boolean {
  return Boolean(
    countryIso2 && CITY_COUNTRIES[countryIso2.trim().toUpperCase()],
  );
}

/** Countries with city data, with how many cities each has. */
export function cityDataCountries(): Record<string, number> {
  return { ...CITY_COUNTRIES };
}

const fold = (s: string) =>
  s.normalize("NFD").replace(/\p{M}/gu, "").trim().toLowerCase();
