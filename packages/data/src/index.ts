export * from "./db";

import {
  CITIES_LIST,
  COMPACT_COUNTRIES,
  CURRENCIES_LIST,
  LANGUAGES_LIST,
  STATES_LIST,
  TIMEZONES_LIST,
} from "./db";

const DATASETS = {
  countries: COMPACT_COUNTRIES,
  currencies: CURRENCIES_LIST,
  languages: LANGUAGES_LIST,
  timezones: TIMEZONES_LIST,
  states: STATES_LIST,
  cities: CITIES_LIST,
} as const;

/** Raw dataset by name. Async so large datasets can move to lazy files without an API change. */
export async function loadDataset(
  name: keyof typeof DATASETS,
): Promise<unknown[]> {
  const data = DATASETS[name];
  if (!data) throw new Error(`Unknown dataset "${name}"`);
  return data as unknown[];
}
