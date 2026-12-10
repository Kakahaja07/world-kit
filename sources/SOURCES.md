# Data sources

`packages/data/src/generated.ts` is built by `pnpm generate-data`
(`scripts/build-data.ts`) from the sources below. Versions are pinned so a
rebuild gives the same output.

| Source | Version | Used for | Licence |
|---|---|---|---|
| [Unicode CLDR](https://cldr.unicode.org/), npm `cldr-core` | 49.0.0 | currencies in use per country, currency decimal digits, official languages, week start, UN M49 regions | [Unicode License v3](https://www.unicode.org/license.txt) |
| Unicode CLDR, npm `cldr-bcp47` | 49.0.0 | current IANA time zone names, time zone to country | Unicode License v3 |
| ICU, through Node.js `Intl` | the Node version in the generated file's header | English and native names, currency symbols, time zone list and offsets | Unicode License v3 |
| [GeoNames](https://www.geonames.org/) `countryInfo.txt` (this folder) | downloaded 2026-12-10 | ISO 3166-1 list, capitals, continents, postal code patterns, calling codes for uninhabited territories | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |
| Unicode CLDR release-49 XML from [github.com/unicode-org/cldr](https://github.com/unicode-org/cldr/tree/release-49/common): `cldr-subdivisions-en.xml` (subdivisions/en.xml), `cldr-subdivisions.xml` (supplemental/subdivisions.xml), `cldr-validity-subdivision.xml` (validity/subdivision.xml) | release-49, downloaded 2026-12-10 | ISO 3166-2 codes in use, their hierarchy and English names (the npm packages don't include these files) | Unicode License v3 |
| [Debian iso-codes](https://salsa.debian.org/iso-codes-team/iso-codes) `iso-codes-iso_3166-2.json` (data/iso_3166-2.json) | v4.20.1, downloaded 2026-12-10 | subdivision type ("State", "Province", "Union territory"…) | [LGPL-2.1-or-later](https://www.gnu.org/licenses/old-licenses/lgpl-2.1.html) |
| [libphonenumber-js](https://gitlab.com/catamphetamine/libphonenumber-js), metadata from Google libphonenumber | 1.13.18 | calling codes, mobile number lengths; also a runtime dependency of `@worldkit/phone` for parsing, formatting and validation | MIT (code), Apache-2.0 (Google's metadata) |
| [GeoNames](https://www.geonames.org/) postal codes `allCountries.zip` (`geonames-postal/`, not in git: `pnpm fetch-postal`) | downloaded 2026-12-10 | `@worldkit/postal-data`: places, district and state for each postal code in about 120 countries; built by `pnpm generate-postal` (`scripts/build-postal.ts`) | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |
| [GeoNames](https://www.geonames.org/) `cities1000.zip` and `admin1CodesASCII.txt` (`geonames-cities/`, not in git: `pnpm fetch-cities`) | downloaded 2026-12-10 | every place of 1,000+ people: `@worldkit/cities-data` (all), and `packages/data/src/cities.generated.ts` (capitals and 100,000+); built by `pnpm generate-cities` (`scripts/build-cities.ts`) | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |
| Hand-maintained list in `scripts/build-data.ts` | checked 2026-12 | countries that drive on the left (from Wikipedia, "Left- and right-hand traffic") | n/a |

## Attribution

Country capitals, continents, postal code patterns and the postal code
directory in `@worldkit/postal-data`, and the cities in `@worldkit/cities` and
`@worldkit/cities-data` contain data from GeoNames
(https://www.geonames.org/), licensed under CC BY 4.0.

Subdivision types come from the Debian iso-codes project
(https://salsa.debian.org/iso-codes-team/iso-codes), licensed under
LGPL-2.1-or-later. That licence applies to this data, not to WorldKit's code.

## Updating

1. Bump `cldr-core`, `cldr-bcp47` or `libphonenumber-js` in the root
   `package.json`, or replace a downloaded file in this folder (GeoNames, the
   CLDR XML from a newer `release-NN` tag, iso-codes from a newer tag) and
   update its version and date above.
2. Run `pnpm generate-data`, then `pnpm test`. The coverage tests fail if a
   source loses countries, currencies or time zones.
3. Review the diff of `generated.ts` before committing.
