import { CITIES_LIST } from "@worldkit/data";

// Built in: every capital and every city of 100,000+ people (GeoNames).
// For every town of 1,000+ people, use @worldkit/cities-data.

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
  population?: number;
  /** IANA time zone, e.g. "Asia/Kolkata". */
  timezone?: string;
}

const byCountry = new Map<string, City[]>();
// Name -> most populous city with that name (Paris, France rather than Paris, Texas)
const byName = new Map<string, City>();
const byCountryAndName = new Map<string, City>();
const nameKey = (name: string) => name.trim().toLowerCase();

for (const c of CITIES_LIST) {
  const list = byCountry.get(c.country);
  if (list) list.push(c);
  else byCountry.set(c.country, [c]);
  const k = nameKey(c.name);
  const known = byName.get(k);
  if (!known || (c.population ?? 0) > (known.population ?? 0)) byName.set(k, c);
  if (!byCountryAndName.has(`${c.country}:${k}`))
    byCountryAndName.set(`${c.country}:${k}`, c);
}

/**
 * Major cities of a country, largest first (e.g. "IN" -> Mumbai, Delhi, Bengaluru…),
 * or all built-in cities if no country is given.
 */
export function cities(countryIso2?: string): City[] {
  if (!countryIso2) return CITIES_LIST;
  return byCountry.get(countryIso2.trim().toUpperCase()) ?? [];
}

/**
 * Lookup a city by name (case-insensitive). Without a country, the most
 * populous city of that name: city("Paris") is Paris, France; city("Paris", "US") is Paris, Texas
 * only if it is built in.
 */
export function city(name: string, countryIso2?: string): City | undefined {
  if (!name) return undefined;
  if (countryIso2) {
    return byCountryAndName.get(
      `${countryIso2.trim().toUpperCase()}:${nameKey(name)}`,
    );
  }
  return byName.get(nameKey(name));
}

/**
 * Lazy loads cities dataset asynchronously (for high performance code splitting).
 */
export async function loadCities(): Promise<City[]> {
  return CITIES_LIST;
}

// Names used in the documentation at worldkit.in

/** Major cities of a country, largest first. */
export function getCitiesByCountry(countryIso2: string): City[] {
  return countryIso2 ? cities(countryIso2) : [];
}

/** The built-in city closest to a point (great-circle distance). */
export function findNearestCity(lat: number, lng: number): City | undefined {
  const rad = Math.PI / 180;
  let best: City | undefined;
  let bestDistance = Number.POSITIVE_INFINITY;
  for (const c of CITIES_LIST) {
    const dLat = (c.lat - lat) * rad;
    const dLng = (c.lng - lng) * rad;
    const h =
      Math.sin(dLat / 2) ** 2 +
      Math.cos(lat * rad) * Math.cos(c.lat * rad) * Math.sin(dLng / 2) ** 2;
    if (h < bestDistance) {
      bestDistance = h;
      best = c;
    }
  }
  return best;
}
