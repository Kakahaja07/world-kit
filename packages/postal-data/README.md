# @worldkit/postal-data

Postal code lookup for about 120 countries: the places, district and state behind a ZIP, PIN or postcode.

```bash
npm install @worldkit/postal-data
```

```ts
import { lookupPostalCode, hasPostalData } from "@worldkit/postal-data";

await lookupPostalCode("560001", "IN");
// [{ country: "IN", postalCode: "560001",
//    places: ["Bangalore G.P.O.", "Vasanthanagar", …],
//    district: "Bengaluru", state: "Karnataka", stateCode: "KA",
//    lat: 12.9762, lng: 77.6033 }]

await lookupPostalCode("90210", "US");   // Beverly Hills, California
await lookupPostalCode("100-0001", "JP"); // dashes and spaces are optional
hasPostalData("IN"); // true
```

## How it loads

Each country is a separate file, loaded the first time you look up a code in that country and then kept in memory. An app that only looks up Indian PIN codes loads only India's file (about 2.7 MB). Bundlers such as Vite and webpack split each country into its own chunk.

The package is ES modules only. From CommonJS, use `await import("@worldkit/postal-data")`.

## API

- `lookupPostalCode(postalCode, countryIso2): Promise<PostalPlace[]>`: every area that uses the code. `[]` for an unknown code or a country without data.
- `hasPostalData(countryIso2): boolean`
- `postalDataCountries(): Record<string, number>`: countries with data and how many postal codes each has.

`stateCode` is the ISO 3166-2 code without the country prefix, the same code `@worldkit/states` uses. It is `""` where the source's state name couldn't be matched to ISO (most of Russia and South Korea, whose names are in Cyrillic and Hangul).

## Coverage

The data comes from [GeoNames](https://www.geonames.org/) and covers the countries whose postal services publish under a compatible licence. Some are partial:

- United Kingdom, Canada, Netherlands: the first part of the code only ("SW1A 1AA" finds "SW1A").
- Chile, China, Ireland, Malta, Argentina, Brazil: shortened or major codes only.

Postal code formats for every country are checked by `@worldkit/postal` (`isValidPostalCode`), which doesn't need this package.

## Licence

Code: MIT. Data: from GeoNames, licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Credit GeoNames (a link to www.geonames.org) where you show the data.
