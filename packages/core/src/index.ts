import { cities, city } from "@worldkit/cities";
import { countries, country, countryByName, exists } from "@worldkit/countries";
import {
  currencies,
  currency,
  currencyByCountry,
  currencySymbol,
} from "@worldkit/currencies";
import { flagEmoji, flagSvg } from "@worldkit/flags";
import {
  formatAddress,
  formatCurrency,
  formatPhone,
} from "@worldkit/formatters";
import { language, languages } from "@worldkit/languages";
import { mobileLength, phoneCode, validatePhone } from "@worldkit/phone";
import { postalRegex, validatePostalCode } from "@worldkit/postal";
import { search } from "@worldkit/search";
import { state, states } from "@worldkit/states";
import { timezones, utcOffset } from "@worldkit/timezone";
import {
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
};

export default world;
