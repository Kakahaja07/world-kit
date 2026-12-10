import { country as getCountry } from "@worldkit/countries";
import { formatPhone } from "@worldkit/phone";

export { formatPhone };

export interface AddressInput {
  street?: string;
  street2?: string;
  city?: string;
  state?: string;
  postalCode?: string;
  country?: string; // ISO2 or Name
}

/**
 * Formats multi-line postal address based on country standards.
 */
export function formatAddress(address: AddressInput): string {
  if (!address) return "";

  const streetLine = [address.street, address.street2]
    .filter(Boolean)
    .join(", ");
  const cityStateZip = [address.city, address.state, address.postalCode]
    .filter(Boolean)
    .join(" ");

  let countryName = address.country || "";
  if (countryName.length === 2) {
    const c = getCountry(countryName);
    if (c) countryName = c.name;
  }

  const lines = [streetLine, cityStateZip, countryName].filter(Boolean);
  return lines.join("\n");
}

/**
 * Formats a currency number using Intl.NumberFormat with fallback.
 */
export function formatCurrency(
  amount: number,
  currencyCode = "USD",
  locale = "en-US",
): string {
  try {
    return new Intl.NumberFormat(locale, {
      style: "currency",
      currency: currencyCode.toUpperCase(),
    }).format(amount);
  } catch {
    return `${currencyCode.toUpperCase()} ${amount.toFixed(2)}`;
  }
}

// Names used in the documentation at worldkit.in

/** Formats a number with a locale's grouping, e.g. 1234567 in "en-IN" -> "12,34,567". */
export function formatNumber(value: number, locale = "en-US"): string {
  try {
    return new Intl.NumberFormat(locale).format(value);
  } catch {
    return String(value);
  }
}
