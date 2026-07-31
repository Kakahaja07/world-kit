import { country } from "@worldkit/countries";

/**
 * Get country calling code (e.g. "IN" -> 91, "US" -> 1).
 */
export function phoneCode(countryIso2: string): number | undefined {
  const c = country(countryIso2);
  return c ? c.phone : undefined;
}

/**
 * Get expected mobile phone number length for country.
 */
export function mobileLength(countryIso2: string): number | undefined {
  const c = country(countryIso2);
  return c ? c.mobileLength : undefined;
}

/**
 * Validates whether a phone number matches country rules and calling code / mobile length.
 */
export function validatePhone(phone: string, countryIso2?: string): boolean {
  if (!phone) return false;
  const digitsOnly = phone.replace(/\D/g, "");
  if (!digitsOnly || digitsOnly.length < 5 || digitsOnly.length > 15)
    return false;

  if (countryIso2) {
    const c = country(countryIso2);
    if (!c) return false;
    const callingPrefix = String(c.phone);
    if (digitsOnly.startsWith(callingPrefix)) {
      const nationalPart = digitsOnly.slice(callingPrefix.length);
      return nationalPart.length === c.mobileLength;
    }
    return digitsOnly.length === c.mobileLength;
  }
  return true;
}

/**
 * Formats phone number nicely according to country prefix.
 */
export function formatPhone(phone: string, countryIso2?: string): string {
  if (!phone) return "";
  const digitsOnly = phone.replace(/\D/g, "");
  if (!digitsOnly) return phone;

  if (countryIso2) {
    const c = country(countryIso2);
    if (c) {
      const prefix = String(c.phone);
      if (digitsOnly.startsWith(prefix)) {
        const rest = digitsOnly.slice(prefix.length);
        if (rest.length === 10) {
          return `+${prefix} ${rest.slice(0, 5)} ${rest.slice(5)}`;
        }
        return `+${prefix} ${rest}`;
      }
      if (digitsOnly.length === c.mobileLength && digitsOnly.length === 10) {
        return `+${prefix} ${digitsOnly.slice(0, 5)} ${digitsOnly.slice(5)}`;
      }
      return `+${prefix} ${digitsOnly}`;
    }
  }

  if (phone.startsWith("+")) {
    return `+${digitsOnly}`;
  }
  return digitsOnly;
}
