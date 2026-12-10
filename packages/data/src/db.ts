import { CITY_ROWS } from "./cities.generated";
import type { CityData } from "./types";

export * from "./generated";
export * from "./types";

/** Every capital and every city of 100,000+ people, largest first within each country. */
export const CITIES_LIST: CityData[] = CITY_ROWS.map(
  ([id, name, country, state, lat, lng, population, timezone]) => ({
    id,
    name,
    country,
    ...(state ? { state } : {}),
    lat,
    lng,
    population,
    timezone,
  }),
);
