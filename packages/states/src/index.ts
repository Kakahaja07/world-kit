import { STATES_LIST, type StateData } from "@worldkit/data";

export interface State {
  code: string;
  name: string;
  country: string;
  type?: string;
}

/**
 * Returns states/provinces for a given country ISO2 code (e.g. "IN" -> Delhi, Maharashtra, etc.).
 */
export function states(countryIso2?: string): State[] {
  if (!countryIso2) return STATES_LIST;
  const iso2 = countryIso2.trim().toUpperCase();
  return STATES_LIST.filter((s) => s.country.toUpperCase() === iso2);
}

/**
 * Lookup state by country code and state code or name.
 */
export function state(
  countryIso2: string,
  stateCodeOrName: string,
): State | undefined {
  const list = states(countryIso2);
  const query = stateCodeOrName.trim().toLowerCase();
  return list.find(
    (s) => s.code.toLowerCase() === query || s.name.toLowerCase() === query,
  );
}
