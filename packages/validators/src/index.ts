import { exists as validateCountry } from "@worldkit/countries";
import { currency as getCurrency } from "@worldkit/currencies";
import { validatePhone } from "@worldkit/phone";
import { validatePostalCode } from "@worldkit/postal";

export { validateCountry, validatePhone, validatePostalCode };

/**
 * Validates currency code existence (e.g. "USD" -> true, "XYZ" -> false).
 */
export function validateCurrency(code: string): boolean {
  return Boolean(getCurrency(code));
}

/**
 * Validates EU & GB VAT identification numbers.
 */
export function validateVat(vatNumber: string): boolean {
  if (!vatNumber || typeof vatNumber !== "string") return false;
  const cleanVat = vatNumber.replace(/[\s\.-]/g, "").toUpperCase();
  if (cleanVat.length < 4 || cleanVat.length > 15) return false;

  const countryPrefix = cleanVat.slice(0, 2);
  const vatRules: Record<string, RegExp> = {
    GB: /^(GB)?([0-9]{9}|[0-9]{12}|(HA|GD)[0-9]{3})$/,
    DE: /^(DE)?[0-9]{9}$/,
    FR: /^(FR)?[0-9A-Z]{2}[0-9]{9}$/,
    IT: /^(IT)?[0-9]{11}$/,
    ES: /^(ES)?[0-9A-Z][0-9]{7}[0-9A-Z]$/,
    NL: /^(NL)?[0-9]{9}B[0-9]{2}$/,
    BE: /^(BE)?[01][0-9]{9}$/,
    AT: /^(AT)?U[0-9]{8}$/,
    CH: /^(CHE)?[0-9]{9}(MWST|TVA|IVA)?$/,
  };

  const rule = vatRules[countryPrefix];
  if (rule) {
    return rule.test(cleanVat);
  }
  // Generic validation rule for alphanumeric VAT format
  return /^[A-Z]{2}[A-Z0-9]{2,13}$/.test(cleanVat);
}

// Names used in the documentation at worldkit.in

/** True for an ISO 3166-1 alpha-2 or alpha-3 country code. */
export const isCountryCode = validateCountry;
