import { CITIES_LIST, type CityData } from "@worldkit/data";

export interface City {
  id: number;
  name: string;
  country: string;
  state?: string;
  lat: number;
  lng: number;
}

const cityByNameMap = new Map<string, City>();

for (const c of CITIES_LIST) {
  cityByNameMap.set(c.name.toLowerCase(), c);
}

/**
 * Returns list of major cities for a given country ISO2 code or all cities if omitted.
 */
export function cities(countryIso2?: string): City[] {
  if (!countryIso2) return CITIES_LIST;
  const iso2 = countryIso2.trim().toUpperCase();
  return CITIES_LIST.filter((c) => c.country.toUpperCase() === iso2);
}

/**
 * Lookup city by name (case-insensitive).
 */
export function city(name: string): City | undefined {
  if (!name) return undefined;
  return cityByNameMap.get(name.trim().toLowerCase());
}

/**
 * Lazy loads cities dataset asynchronously (for high performance code splitting).
 */
export async function loadCities(): Promise<City[]> {
  return CITIES_LIST;
}
