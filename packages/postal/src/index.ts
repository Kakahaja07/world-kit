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
  const pattern = postalRegex(countryIso2);
  if (!pattern) return true; // If country has no specific format required, accept string
  try {
    const re = new RegExp(pattern, "i");
    return re.test(postalCode.trim());
  } catch {
    return false;
  }
}
