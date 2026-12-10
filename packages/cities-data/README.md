# @worldkit/cities-data

Every city and town of 1,000+ people in 245 countries (about 162,000 places), with state, coordinates, population and time zone.

```bash
npm install @worldkit/cities-data
```

```ts
import { loadCities, searchCities, findNearestCity } from "@worldkit/cities-data";

const india = await loadCities("IN"); // largest first
india[0];
// { id: 1275339, name: "Mumbai", country: "IN", state: "MH",
//   lat: 19.0728, lng: 72.8826, population: 12691836, timezone: "Asia/Kolkata" }

await searchCities("sao pa", "BR");         // [São Paulo, …]: accents optional
await findNearestCity(12.97, 77.59, "IN");  // Bengaluru
```

## How it loads

Each country is a separate file, loaded the first time it's needed and then kept in memory. India's file is about 0.4 MB. Bundlers such as Vite and webpack split each country into its own chunk.

The package is ES modules only. From CommonJS, use `await import("@worldkit/cities-data")`.

`@worldkit/cities` already includes every capital and every city of 100,000+ people, synchronously and without this package. Install this one when you need smaller towns.

## API

- `loadCities(countryIso2): Promise<City[]>`: every city and town in the country, largest first. `[]` for a country without data.
- `searchCities(query, countryIso2, limit = 20): Promise<City[]>`: names starting with the query, ignoring case and accents.
- `findNearestCity(lat, lng, countryIso2): Promise<City | undefined>`
- `hasCityData(countryIso2): boolean`
- `cityDataCountries(): Record<string, number>`: countries with data and how many cities each has.

`state` is the ISO 3166-2 code without the country prefix, the same code `@worldkit/states` uses. It's absent where the source's state couldn't be matched (about 12% of places, mostly where GeoNames uses names ISO doesn't).

## Licence

Code: MIT. Data: from [GeoNames](https://www.geonames.org/), licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Credit GeoNames (a link to www.geonames.org) where you show the data.
