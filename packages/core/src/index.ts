import {
  cities,
  city,
  findNearestCity,
  getCitiesByCountry,
} from "@worldkit/cities";
import {
  countries,
  country,
  countryByName,
  exists,
  getAllCountries,
  getCountriesByContinent,
  getCountryByCode,
  searchCountries,
} from "@worldkit/countries";
import {
  currencies,
  currency,
  currencyByCountry,
  currencySymbol,
  getCurrency,
} from "@worldkit/currencies";
import { flagEmoji, flagSvg, getFlagEmoji, getFlagUrl } from "@worldkit/flags";
import {
  formatAddress,
  formatCurrency,
  formatNumber,
  formatPhone,
} from "@worldkit/formatters";
import {
  getLanguage,
  getLanguagesByCountry,
  language,
  languages,
} from "@worldkit/languages";
import {
  formatAsYouType,
  isValidPhone,
  mobileLength,
  parsePhone,
  phoneCode,
  validatePhone,
} from "@worldkit/phone";
import {
  getPostalFormat,
  isValidPostalCode,
  postalRegex,
  validatePostalCode,
} from "@worldkit/postal";
import { search, searchAll } from "@worldkit/search";
import {
  getStateByCode,
  getStatesByCountry,
  state,
  states,
  subdivisions,
} from "@worldkit/states";
import {
  getCurrentTime,
  getTimezonesByCountry,
  timezoneInfo,
  timezones,
  utcOffset,
} from "@worldkit/timezone";
import {
  isCountryCode,
  validateCountry,
  validateCurrency,
  validateVat,
} from "@worldkit/validators";

export * from "@worldkit/cities";
export * from "@worldkit/countries";
export * from "@worldkit/currencies";
export * from "@worldkit/flags";
export * from "@worldkit/formatters";
export * from "@worldkit/languages";
export * from "@worldkit/phone";
export * from "@worldkit/postal";
export * from "@worldkit/search";
export * from "@worldkit/states";
export * from "@worldkit/timezone";
export * from "@worldkit/validators";

/** Lowercases and strips accents, for matching user input: "Côte d'Ivoire" -> "cote d'ivoire". */
export function normalize(value: string): string {
  return (value ?? "")
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .trim()
    .toLowerCase();
}

export interface WorldkitIndex<T> {
  get(key: string): T | undefined;
  has(key: string): boolean;
  readonly size: number;
}

/** O(1) lookup index over any list, keyed case- and accent-insensitively. */
export function createIndex<T>(
  items: readonly T[],
  keyFn: (item: T) => string,
): WorldkitIndex<T> {
  const map = new Map<string, T>();
  for (const item of items) map.set(normalize(keyFn(item)), item);
  return {
    get: (key) => map.get(normalize(key)),
    has: (key) => map.has(normalize(key)),
    get size() {
      return map.size;
    },
  };
}

/**
 * Unified `world` ecosystem facade for modern global data queries.
 */
export const world = {
  // Countries
  countries,
  country,
  countryByName,
  exists,

  // Currency
  currencies,
  currency,
  currencyByCountry,
  currencySymbol,

  // Languages
  languages,
  language,

  // Phone
  phoneCode,
  mobileLength,

  // Postal
  postalRegex,

  // Timezones
  timezones,
  utcOffset,

  // Flags
  flagEmoji,
  flagSvg,

  // Geography
  states,
  state,
  cities,
  city,

  // Validation
  validatePhone,
  validateVat,
  validatePostalCode,
  validateCountry,
  validateCurrency,

  // Formatter
  formatPhone,
  formatAddress,
  formatCurrency,

  // Search
  search,

  // Names used in the documentation at worldkit.in
  getAllCountries,
  getCountryByCode,
  searchCountries,
  getCountriesByContinent,
  getStatesByCountry,
  getStateByCode,
  subdivisions,
  getCitiesByCountry,
  findNearestCity,
  getCurrency,
  getLanguage,
  getLanguagesByCountry,
  parsePhone,
  isValidPhone,
  formatAsYouType,
  isValidPostalCode,
  getPostalFormat,
  getTimezonesByCountry,
  getCurrentTime,
  timezoneInfo,
  isCountryCode,
  formatNumber,
  getFlagEmoji,
  getFlagUrl,
  searchAll,
  normalize,
  createIndex,
};

export default world;
