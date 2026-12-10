# Changelog

All @worldkit packages share one version number.

## 2.0.0

Data generated from open sources replaces the hand-typed sample data. Full notes, with a table of every changed result: [.github/release-notes/v2.0.0.md](.github/release-notes/v2.0.0.md).

### Breaking

- `validatePhone` follows each country's real numbering rules (libphonenumber). Without a country, the number must be international.
- `formatPhone` formats by those rules (`"+1 415 555 0100"`) and returns input it can't read unchanged.
- `utcOffset` returns `""` for an unknown zone (was `"+00:00"`), and the offset in effect at that moment, daylight saving included.
- `validatePostalCode` returns `false` for an unknown country (was `true`).
- `states(country)` returns first-level subdivisions only; `subdivisions(country)` returns every level.
- State codes follow ISO 3166-2 (`DE-NRW` is now `DE-NW`); city IDs are GeoNames IDs; city names follow GeoNames (`"New York City"`).

### Added

- Data: all 249 countries, 153 currencies, 198 languages, 417 time zones, 5,027 ISO 3166-2 subdivisions, and 5,936 built-in cities (capitals and 100,000+) with population, time zone and state.
- `@worldkit/postal-data` (new, opt-in): postal code lookup for about 120 countries, loaded per country.
- `@worldkit/cities-data` (new, opt-in): 162,370 cities and towns of 1,000+ people, loaded per country.
- `parsePhone`, `formatAsYouType`, `subdivisions`, `findNearestCity`, `getCurrentTime`, and the function names used in the documentation (`getCountryByCode`, `getStatesByCountry` and others) alongside the 1.x names.
- `Country.postalFormat`, `City.population`, `City.timezone`, `State.parent`, `Language.direction`; `weekStart` can be `"friday"`.

### Changed

- `@worldkit/phone` depends on `libphonenumber-js`.
- `@worldkit/search` and `@worldkit/react` depend on `@worldkit/data` instead of bundling a copy of it.
- `@worldkit/data` no longer ships source maps.
- The repository's tests and builds need Node.js 20.19+; published packages are unaffected.

### Data sources

Unicode CLDR 49, ICU, GeoNames (CC BY 4.0: credit GeoNames where you show its data), Debian iso-codes 4.20.1 and libphonenumber-js 1.13.18. See [sources/SOURCES.md](sources/SOURCES.md).

## 1.0.3 and earlier

Not recorded.
