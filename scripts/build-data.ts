/**
 * Builds packages/data/src/generated.ts from pinned sources.
 *
 * Sources (see sources/SOURCES.md for versions and licences):
 * - Unicode CLDR (cldr-core, cldr-bcp47): currencies per country, currency
 *   digits, official languages, week start, UN M49 regions, time zone names
 * - ICU via Node's Intl: display names, currency symbols, time zone offsets
 * - GeoNames countryInfo.txt: the ISO 3166-1 list, capitals, continents,
 *   postal code patterns, calling codes for regions libphonenumber lacks
 * - libphonenumber-js: calling codes and mobile number lengths
 *
 * Run with `pnpm generate-data`. The output is deterministic for a given set of
 * sources and Node version.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { getCountryCallingCode, getExampleNumber } from "libphonenumber-js/max";
import examples from "libphonenumber-js/mobile/examples";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT = path.join(root, "packages/data/src/generated.ts");
const readJson = (p: string) =>
  JSON.parse(fs.readFileSync(path.join(root, p), "utf8"));
const cldr = (file: string) =>
  readJson(`node_modules/cldr-core/supplemental/${file}`).supplemental;

// Retired codes GeoNames still lists, and Kosovo (user-assigned, not ISO 3166-1)
const NOT_ISO = new Set(["AN", "CS", "XK"]);

const CONTINENTS = [
  "Africa",
  "Antarctica",
  "Asia",
  "Europe",
  "North America",
  "Oceania",
  "South America",
];
const GEONAMES_CONTINENT: Record<string, number> = {
  AF: 0,
  AN: 1,
  AS: 2,
  EU: 3,
  NA: 4,
  OC: 5,
  SA: 6,
};

// Countries and territories that drive on the left. Hand-maintained: no
// machine-readable source exists. Source: Wikipedia, "Left- and right-hand
// traffic", list of countries and territories (checked 2026-12).
const LEFT_HAND_TRAFFIC = new Set(
  (
    "AG AI AU BB BD BM BN BS BT BW CC CK CX CY DM FJ FK GB GD GG GY HK ID IE IM IN JE JM JP " +
    "KE KI KN KY LC LK LS MO MS MT MU MV MW MY MZ NA NF NP NR NU NZ PG PK PN SB SC SG SH SR " +
    "SZ TC TH TK TL TO TT TV TZ UG VC VG VI WS ZA ZM ZW"
  ).split(" "),
);

const WEEK_START: Record<string, number> = { mon: 0, sun: 1, sat: 2, fri: 3 };

// --- GeoNames countryInfo -------------------------------------------------
type GeoRow = {
  iso2: string;
  iso3: string;
  numeric: string;
  name: string;
  capital: string;
  continent: string;
  phone: string;
  postalFormat: string;
  postalRegex: string;
};
const geo: GeoRow[] = fs
  .readFileSync(path.join(root, "sources/geonames-countryInfo.txt"), "utf8")
  .split(/\r?\n/)
  .filter((l) => l && !l.startsWith("#"))
  .map((l) => l.split("\t"))
  .map((r) => ({
    iso2: r[0],
    iso3: r[1],
    numeric: r[2].padStart(3, "0"),
    name: r[4],
    capital: r[5],
    continent: r[8],
    phone: r[12],
    postalFormat: r[13],
    postalRegex: r[14],
  }))
  .filter((r) => !NOT_ISO.has(r.iso2))
  .sort((a, b) => a.iso2.localeCompare(b.iso2));

// --- CLDR -----------------------------------------------------------------
const currencyData = cldr("currencyData.json").currencyData;
const territoryInfo = cldr("territoryInfo.json").territoryInfo;
const weekData = cldr("weekData.json").weekData;
const containment = cldr("territoryContainment.json").territoryContainment;
const bcp47tz = readJson("node_modules/cldr-bcp47/bcp47/timezone.json").keyword
  .u.tz;

const regionNames = new Intl.DisplayNames("en", { type: "region" });
const shortRegionNames = new Intl.DisplayNames("en", {
  type: "region",
  style: "short",
});
// CLDR's names are written for menus ("Hong Kong SAR China", "St. Kitts & Nevis").
// Use the short form where it is the common name, and spell out "&" and "St.".
const USE_SHORT_NAME = new Set(["HK", "MM", "MO", "PS"]);
function countryName(iso2: string, fallback: string): string {
  const name =
    (USE_SHORT_NAME.has(iso2)
      ? shortRegionNames.of(iso2)
      : regionNames.of(iso2)) ?? fallback;
  return name.replace(/ & /g, " and ").replace(/\bSt\. /g, "Saint ");
}
const languageNames = new Intl.DisplayNames("en", {
  type: "language",
  fallback: "none",
});
const currencyNames = new Intl.DisplayNames("en", { type: "currency" });

/** Currencies that are legal tender in a region today. */
function currentCurrencies(region: string): string[] {
  const list: Record<string, { _to?: string; _tender?: string }>[] =
    currencyData.region[region] ?? [];
  return list
    .flatMap((entry) => Object.entries(entry))
    .filter(([, v]) => !v._to && v._tender !== "false")
    .map(([code]) => code);
}

/** Official languages first, by population share; the largest language if none is official. */
function officialLanguages(region: string): string[] {
  const pop: Record<
    string,
    { _populationPercent?: string; _officialStatus?: string }
  > = territoryInfo[region]?.languagePopulation ?? {};
  const rows = Object.entries(pop).map(([code, v]) => ({
    code: code.split("_")[0],
    share: Number(v._populationPercent ?? 0),
    official:
      v._officialStatus === "official" ||
      v._officialStatus === "de_facto_official",
  }));
  rows.sort((a, b) => b.share - a.share);
  const official = rows.filter((r) => r.official);
  const picked = official.length ? official : rows.slice(0, 1);
  return [...new Set(picked.map((r) => r.code))];
}

// UN M49: the smallest numeric container is the subregion, its top-level
// parent (Africa, Americas, Asia, Europe, Oceania) is the region.
const M49_REGIONS = ["002", "019", "142", "150", "009"];
const numericContainers = Object.entries(
  containment as Record<
    string,
    { _contains?: string[]; _grouping?: string; _status?: string }
  >,
).filter(
  ([k, v]) => /^\d{3}$/.test(k) && !v._grouping && v._status !== "deprecated",
);
function containersOf(code: string) {
  return numericContainers
    .filter(([, v]) => v._contains?.includes(code))
    .map(([k]) => k);
}
function m49(region: string): { region: string; subregion: string } {
  const direct = containersOf(region).filter((k) => k !== "001");
  if (!direct.length) return { region: "", subregion: "" };
  const sub = direct[0];
  let top = sub;
  for (let guard = 0; !M49_REGIONS.includes(top) && guard < 5; guard++) {
    const up = containersOf(top).filter((k) => k !== "001");
    if (!up.length) break;
    top = up[0];
  }
  return {
    region: M49_REGIONS.includes(top) ? (regionNames.of(top) ?? "") : "",
    subregion: sub === top ? "" : (regionNames.of(sub) ?? ""),
  };
}

// --- Time zones: ICU's list, renamed to current IANA names via CLDR -------
const ianaName = new Map<string, string>();
const zoneCountry = new Map<string, string>();
for (const [key, v] of Object.entries(
  bcp47tz as Record<
    string,
    { _alias?: string; _iana?: string; _deprecated?: string }
  >,
)) {
  if (!v._alias || v._deprecated === "true") continue;
  const aliases = v._alias.split(" ");
  const iana = v._iana ?? aliases[0];
  for (const a of aliases) ianaName.set(a, iana);
  if (/^[a-z]{5}$/.test(key))
    zoneCountry.set(iana, key.slice(0, 2).toUpperCase());
}
const toIana = (z: string) => ianaName.get(z) ?? z;

const REFERENCE_YEAR = 2025;
function offsetMinutesAt(timeZone: string, date: Date): number {
  const part = new Intl.DateTimeFormat("en-US", {
    timeZone,
    timeZoneName: "longOffset",
  })
    .formatToParts(date)
    .find((p) => p.type === "timeZoneName")?.value;
  const m = part?.match(/GMT([+-])(\d{2}):(\d{2})/);
  if (!m) return 0;
  return (m[1] === "-" ? -1 : 1) * (Number(m[2]) * 60 + Number(m[3]));
}
const formatOffset = (min: number) => {
  const sign = min < 0 ? "-" : "+";
  const a = Math.abs(min);
  return `${sign}${String(Math.floor(a / 60)).padStart(2, "0")}:${String(a % 60).padStart(2, "0")}`;
};

const isoSet = new Set(geo.map((g) => g.iso2));
const zoneNames = [
  ...new Set(Intl.supportedValuesOf("timeZone").map(toIana)),
].sort();
const TIMEZONES = zoneNames.map((name) => {
  // Standard time is the smaller of the January and July offsets
  const jan = offsetMinutesAt(name, new Date(Date.UTC(REFERENCE_YEAR, 0, 1)));
  const jul = offsetMinutesAt(name, new Date(Date.UTC(REFERENCE_YEAR, 6, 1)));
  const std = Math.min(jan, jul);
  const country = zoneCountry.get(name);
  return {
    name,
    offset: formatOffset(std),
    offsetMinutes: std,
    country: country && isoSet.has(country) ? country : "",
  };
});
const tzIndex = new Map(TIMEZONES.map((z, i) => [z.name, i]));

function zonesFor(region: string): number[] {
  const loc = new Intl.Locale(`und-${region}`) as Intl.Locale & {
    getTimeZones?: () => string[];
    timeZones?: string[];
  };
  const zones = loc.getTimeZones?.() ?? loc.timeZones ?? [];
  return [...new Set(zones.map(toIana))]
    .map((z) => tzIndex.get(z))
    .filter((i): i is number => i !== undefined);
}

// --- Currencies -------------------------------------------------------------
const currencyCountries = new Map<string, string[]>();
for (const g of geo) {
  for (const code of currentCurrencies(g.iso2)) {
    currencyCountries.set(code, [
      ...(currencyCountries.get(code) ?? []),
      g.iso2,
    ]);
  }
}
function symbolOf(code: string): string {
  const fmt = (display: "symbol" | "narrowSymbol") =>
    new Intl.NumberFormat("en", {
      style: "currency",
      currency: code,
      currencyDisplay: display,
    })
      .formatToParts(0)
      .find((p) => p.type === "currency")?.value ?? code;
  const symbol = fmt("symbol");
  return symbol === code ? fmt("narrowSymbol") : symbol;
}
const CURRENCIES = [...currencyCountries.keys()].sort().map((code) => ({
  code,
  name: currencyNames.of(code) ?? code,
  symbol: symbolOf(code),
  digits: Number(
    currencyData.fractions[code]?._digits ??
      currencyData.fractions.DEFAULT._digits,
  ),
  countries: currencyCountries.get(code) ?? [],
}));
const currencyIndex = new Map(CURRENCIES.map((c, i) => [c.code, i]));

// --- Languages: every ISO 639-1 code ICU names, plus official languages ---
function nativeLanguageName(code: string): string {
  const dn = new Intl.DisplayNames(code, {
    type: "language",
    fallback: "none",
  });
  const resolved = new Intl.Locale(dn.resolvedOptions().locale).language;
  const name = resolved === code ? (dn.of(code) ?? "") : "";
  // CLDR writes names for use mid-sentence ("français"); capitalise for standalone display
  return name ? name[0].toLocaleUpperCase(code) + name.slice(1) : "";
}
const languageCodes = new Set<string>();
for (let a = 97; a <= 122; a++) {
  for (let b = 97; b <= 122; b++) {
    const code = String.fromCharCode(a, b);
    if (Intl.getCanonicalLocales(code)[0] !== code) continue; // deprecated aliases (iw, in, ji…)
    const name = languageNames.of(code);
    if (name && name !== code) languageCodes.add(code);
  }
}
const countryLanguages = new Map(
  geo.map((g) => [g.iso2, officialLanguages(g.iso2)]),
);
for (const codes of countryLanguages.values()) {
  for (const c of codes) if (languageNames.of(c)) languageCodes.add(c);
}
const LANGUAGES = [...languageCodes].sort().map((code) => {
  const name = languageNames.of(code) ?? code;
  const loc = new Intl.Locale(code) as Intl.Locale & {
    getTextInfo?: () => { direction: string };
    textInfo?: { direction: string };
  };
  const direction =
    (loc.getTextInfo?.() ?? loc.textInfo)?.direction === "rtl" ? "rtl" : "ltr";
  return {
    code,
    name,
    nativeName: nativeLanguageName(code) || name,
    direction,
  };
});
const languageIndex = new Map(LANGUAGES.map((l, i) => [l.code, i]));

// --- Countries --------------------------------------------------------------
function nativeCountryName(iso2: string, english: string): string {
  const lang = countryLanguages.get(iso2)?.[0];
  if (!lang) return english;
  const dn = new Intl.DisplayNames(`${lang}-${iso2}`, { type: "region" });
  const resolved = new Intl.Locale(dn.resolvedOptions().locale).language;
  return resolved === lang ? (dn.of(iso2) ?? english) : english;
}
function callingCode(g: GeoRow): number {
  try {
    return Number(getCountryCallingCode(g.iso2 as never));
  } catch {
    const first = g.phone.replace(/^\+/, "").match(/\d+/)?.[0];
    return first ? Number(first) : 0;
  }
}
function mobileLength(iso2: string): number {
  try {
    return (
      getExampleNumber(iso2 as never, examples)?.nationalNumber.length ?? 0
    );
  } catch {
    return 0;
  }
}
const flag = (iso2: string) =>
  String.fromCodePoint(
    ...[...iso2].map((ch) => 0x1f1e6 + ch.charCodeAt(0) - 65),
  );

const COUNTRIES = geo.map((g) => {
  const name = countryName(g.iso2, g.name);
  const { region, subregion } = m49(g.iso2);
  const currency = currentCurrencies(g.iso2)[0];
  if (g.postalRegex) new RegExp(g.postalRegex); // throws on a pattern JS can't parse
  return {
    i: Number(g.numeric),
    i2: g.iso2,
    i3: g.iso3,
    num: g.numeric,
    n: name,
    nn: nativeCountryName(g.iso2, name),
    cap: g.capital,
    cont: GEONAMES_CONTINENT[g.continent] ?? -1,
    reg: g.iso2 === "AQ" ? "Antarctica" : region,
    subreg: subregion,
    c: currency ? (currencyIndex.get(currency) ?? -1) : -1,
    l: (countryLanguages.get(g.iso2) ?? [])
      .map((code) => languageIndex.get(code))
      .filter((i): i is number => i !== undefined),
    p: callingCode(g),
    ml: mobileLength(g.iso2),
    tz: zonesFor(g.iso2),
    e: flag(g.iso2),
    post: g.postalRegex,
    pf: g.postalFormat,
    d: LEFT_HAND_TRAFFIC.has(g.iso2) ? 1 : 0,
    ws: WEEK_START[weekData.firstDay[g.iso2] ?? weekData.firstDay["001"]] ?? 0,
  };
});

// Zones CLDR doesn't tie to a country (Asia/Jerusalem, Europe/Busingen…) take
// the first country that lists them.
for (const c of COUNTRIES) {
  for (const i of c.tz) if (!TIMEZONES[i].country) TIMEZONES[i].country = c.i2;
}

// --- States and other ISO 3166-2 subdivisions -------------------------------
// Codes, hierarchy and English names from CLDR; the type ("State", "Province"…)
// from Debian iso-codes. CLDR writes codes as "inka"; ISO writes "IN-KA".
const source = (file: string) =>
  fs.readFileSync(path.join(root, "sources", file), "utf8");
const xmlText = (s: string) =>
  s
    .replace(/&apos;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&")
    .trim();

// Current codes. CLDR shortens runs as "ad02~8" = ad02 … ad08 (last character varies).
const validitySource = source("cldr-validity-subdivision.xml");
const regularBlock =
  validitySource.match(/idStatus='regular'>([\s\S]*?)<\/id>/)?.[1] ?? "";
const currentSubdivisions = new Set<string>();
for (const token of regularBlock
  .replace(/<!--[\s\S]*?-->/g, " ")
  .split(/\s+/)
  .filter(Boolean)) {
  const [start, end] = token.split("~");
  if (!end) {
    currentSubdivisions.add(start);
    continue;
  }
  if (end.length !== 1) throw new Error(`Unexpected CLDR range ${token}`);
  const prefix = start.slice(0, -1);
  for (
    let ch = start.charCodeAt(start.length - 1);
    ch <= end.charCodeAt(0);
    ch++
  ) {
    currentSubdivisions.add(prefix + String.fromCharCode(ch));
  }
}

// Parent of each subdivision: a country ("IN") or another subdivision ("gbeng")
const subdivisionParent = new Map<string, string>();
for (const [, parent, contains] of source("cldr-subdivisions.xml").matchAll(
  /<subgroup type="([A-Za-z0-9]+)" contains="([^"]+)"/g,
)) {
  for (const child of contains.split(" ")) subdivisionParent.set(child, parent);
}

const subdivisionNames = new Map<string, string>();
for (const [, code, name] of source("cldr-subdivisions-en.xml").matchAll(
  /<subdivision type="([a-z0-9]+)">([^<]+)<\/subdivision>/g,
)) {
  subdivisionNames.set(code, xmlText(name));
}

const isoCodes = new Map<string, { name: string; type: string }>(
  (
    JSON.parse(source("iso-codes-iso_3166-2.json"))["3166-2"] as {
      code: string;
      name: string;
      type: string;
    }[]
  ).map((s) => [s.code, s]),
);

const toIsoSuffix = (cldrCode: string) => cldrCode.slice(2).toUpperCase();
const STATES = [...currentSubdivisions]
  .filter((code) => isoSet.has(code.slice(0, 2).toUpperCase()))
  .map((code) => {
    const country = code.slice(0, 2).toUpperCase();
    const iso = isoCodes.get(`${country}-${toIsoSuffix(code)}`);
    const parent = subdivisionParent.get(code);
    const row: {
      code: string;
      name: string;
      country: string;
      type?: string;
      parent?: string;
    } = {
      code: toIsoSuffix(code),
      name: subdivisionNames.get(code) ?? iso?.name ?? "",
      country,
    };
    if (iso?.type) row.type = iso.type;
    if (parent && parent.length > 2) row.parent = toIsoSuffix(parent);
    return row;
  })
  .filter((s) => s.name)
  .sort(
    (a, b) =>
      a.country.localeCompare(b.country) || a.code.localeCompare(b.code),
  );

// --- Write --------------------------------------------------------------------
const rows = (items: unknown[]) =>
  items.map((x) => `  ${JSON.stringify(x)},`).join("\n");
const out = `// Generated by scripts/build-data.ts. Do not edit by hand: run \`pnpm generate-data\`.
// Sources: Unicode CLDR (subdivisions: release-49 XML), Debian iso-codes 4.20.1 (subdivision types, LGPL-2.1),
// Unicode CLDR ${readJson("node_modules/cldr-core/package.json").version}, GeoNames countryInfo (CC BY 4.0),
// libphonenumber-js ${readJson("node_modules/libphonenumber-js/package.json").version}, ICU ${process.versions.icu} (Node ${process.version}).
import type { CompactCountry, CurrencyData, LanguageData, StateData, TimezoneData } from "./types";

export const CONTINENTS: string[] = ${JSON.stringify(CONTINENTS)};

export const CURRENCIES_LIST: CurrencyData[] = [
${rows(CURRENCIES)}
];

export const LANGUAGES_LIST: LanguageData[] = [
${rows(LANGUAGES)}
];

export const TIMEZONES_LIST: TimezoneData[] = [
${rows(TIMEZONES)}
];

export const COMPACT_COUNTRIES: CompactCountry[] = [
${rows(COUNTRIES)}
];

export const STATES_LIST: StateData[] = [
${rows(STATES)}
];
`;
fs.writeFileSync(OUT, out);
console.log(
  `Wrote ${path.relative(root, OUT)}: ${COUNTRIES.length} countries, ${CURRENCIES.length} currencies, ` +
    `${LANGUAGES.length} languages, ${TIMEZONES.length} time zones, ${STATES.length} subdivisions`,
);
