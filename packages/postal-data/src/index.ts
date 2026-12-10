import { POSTAL_COUNTRIES } from "./countries.generated.js";

/**
 * Postal code lookup from GeoNames data (CC BY 4.0), one country file at a time.
 * Country files live in ../countries/<ISO2>.mjs and load on first use, so an app
 * that only looks up Indian PIN codes downloads only India's file.
 */

export interface PostalPlace {
  /** ISO2 of the country, e.g. "IN". */
  country: string;
  /** The postal code as the country writes it, e.g. "560001", "490-1401", "SW1A". */
  postalCode: string;
  /** Localities or post offices that use the code. */
  places: string[];
  /** State, province or region as the source names it, e.g. "Karnataka". "" if none. */
  state: string;
  /** ISO 3166-2 code of the state without the country prefix, e.g. "KA". "" if it couldn't be linked. */
  stateCode: string;
  /** District, county or second-level area, e.g. "Bengaluru". "" if none. */
  district: string;
  /** Approximate centre of the code (GeoNames estimate). */
  lat: number;
  lng: number;
}

type Row = [
  code: string,
  places: string[],
  state: number,
  district: number,
  lat: number,
  lng: number,
];
interface CountryFile {
  states: [name: string, isoCode: string][];
  districts: string[];
  codes: Row[];
}

// Only the first part of postcodes is available for these countries (GeoNames
// doesn't publish full codes): "SW1A 1AA" -> "SW1A", "M5V 3L9" -> "M5V", "1012 AB" -> "1012".
const OUTWARD: Record<string, (code: string) => string> = {
  GB: (c) => (c.length > 4 ? c.slice(0, -3) : c),
  CA: (c) => c.slice(0, 3),
  NL: (c) => c.slice(0, 4),
};

const key = (code: string) => code.toUpperCase().replace(/[\s-]/g, "");

const cache = new Map<
  string,
  Promise<Map<string, PostalPlace[]> | undefined>
>();

function loadCountry(
  iso2: string,
): Promise<Map<string, PostalPlace[]> | undefined> {
  let pending = cache.get(iso2);
  if (!pending) {
    if (!POSTAL_COUNTRIES[iso2]) return Promise.resolve(undefined);
    pending = (async () => {
      const file: CountryFile = (await import(`../countries/${iso2}.mjs`))
        .default;
      const byCode = new Map<string, PostalPlace[]>();
      for (const [code, places, s, d, lat, lng] of file.codes) {
        const [state, stateCode] = file.states[s];
        const entry: PostalPlace = {
          country: iso2,
          postalCode: code,
          places,
          state,
          stateCode,
          district: file.districts[d],
          lat,
          lng,
        };
        const k = key(code);
        const list = byCode.get(k);
        if (list) list.push(entry);
        else byCode.set(k, [entry]);
      }
      return byCode;
    })();
    // A failed load shouldn't stick: let the next call retry
    pending.catch(() => cache.delete(iso2));
    cache.set(iso2, pending);
  }
  return pending;
}

/**
 * Places, district and state for a postal code.
 * lookupPostalCode("560001", "IN") -> [{ places: ["Bangalore G.P.O.", …], district: "Bengaluru", state: "Karnataka", stateCode: "KA", … }]
 * Returns [] for an unknown code or a country without data.
 */
export async function lookupPostalCode(
  postalCode: string,
  countryIso2: string,
): Promise<PostalPlace[]> {
  if (!postalCode || !countryIso2) return [];
  const iso2 = countryIso2.trim().toUpperCase();
  const byCode = await loadCountry(iso2);
  if (!byCode) return [];
  const k = key(postalCode);
  return byCode.get(k) ?? byCode.get(OUTWARD[iso2]?.(k) ?? "") ?? [];
}

/** True if postal code data exists for the country. */
export function hasPostalData(countryIso2: string): boolean {
  return Boolean(
    countryIso2 && POSTAL_COUNTRIES[countryIso2.trim().toUpperCase()],
  );
}

/** Countries with postal code data, with how many postal codes each has. */
export function postalDataCountries(): Record<string, number> {
  return { ...POSTAL_COUNTRIES };
}
