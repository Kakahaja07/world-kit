import { country } from "@worldkit/countries";

/**
 * Get postal code regex string pattern for given country ISO2.
 */
export function postalRegex(countryIso2: string): string {
  const c = country(countryIso2);
  return c ? c.postal : "";
}

/**
 * Validates a postal / ZIP code against country format regex.
 */
export function validatePostalCode(
  countryIso2: string,
  postalCode: string,
): boolean {
  if (!countryIso2 || !postalCode) return false;
  const c = country(countryIso2);
  if (!c) return false; // Unknown country
  const pattern = c.postal;
  if (!pattern) return true; // The country has no postal code format to check against
  try {
    const re = new RegExp(pattern, "i");
    return re.test(postalCode.trim());
  } catch {
    return false;
  }
}

// Names used in the documentation at worldkit.in

export interface PostalFormat {
  country: string;
  /** Regular expression the code must match. */
  regex: string;
  /** Shape of the code: # is a digit, @ a letter, e.g. "#####-####". */
  format: string;
}

/** Validates a postal code. Note the argument order: code first, then country. */
export function isValidPostalCode(
  postalCode: string,
  countryIso2: string,
): boolean {
  return validatePostalCode(countryIso2, postalCode);
}

/** Postal code format of a country, or undefined if it has none. */
export function getPostalFormat(countryIso2: string): PostalFormat | undefined {
  const c = country(countryIso2);
  if (!c || !c.postal) return undefined;
  return { country: c.iso2, regex: c.postal, format: c.postalFormat ?? "" };
}
