import { COMPACT_COUNTRIES, CURRENCIES_LIST } from "@worldkit/data";

export interface Currency {
  code: string;
  name: string;
  symbol: string;
  digits: number;
  countries: string[];
}

const currencyMap = new Map<string, Currency>();
const countryCurrencyMap = new Map<string, Currency>();

for (const curr of CURRENCIES_LIST) {
  currencyMap.set(curr.code.toUpperCase(), curr);
}
for (const c of COMPACT_COUNTRIES) {
  const curr = CURRENCIES_LIST[c.c];
  if (curr) countryCurrencyMap.set(c.i2, curr);
}

/**
 * Returns all supported currencies.
 */
export function currencies(): Currency[] {
  return CURRENCIES_LIST;
}

/**
 * Get currency details by ISO currency code (e.g. "USD", "EUR").
 */
export function currency(code: string): Currency | undefined {
  if (!code) return undefined;
  return currencyMap.get(code.trim().toUpperCase());
}

/**
 * Get currency by country ISO2 code (e.g. "JP" -> JPY, "IN" -> INR).
 */
export function currencyByCountry(countryIso2: string): Currency | undefined {
  if (!countryIso2) return undefined;
  return countryCurrencyMap.get(countryIso2.trim().toUpperCase());
}

/**
 * Get currency symbol by ISO currency code (e.g. "EUR" -> "€").
 */
export function currencySymbol(code: string): string {
  const curr = currency(code);
  return curr ? curr.symbol : "";
}

// Names used in the documentation at worldkit.in

/** Currency by ISO 4217 code. */
export const getCurrency = currency;
