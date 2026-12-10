import { country } from "@worldkit/countries";

/**
 * Generates Unicode Flag Emoji from country ISO2 (e.g. "JP" -> "🇯🇵").
 */
export function flagEmoji(countryIso2: string): string {
  if (!countryIso2 || countryIso2.length !== 2) return "";
  const code = countryIso2.toUpperCase();
  const c1 = code.charCodeAt(0);
  const c2 = code.charCodeAt(1);
  if (c1 < 65 || c1 > 90 || c2 < 65 || c2 > 90) return "";
  return String.fromCodePoint(c1 + 127397) + String.fromCodePoint(c2 + 127397);
}

/**
 * Returns clean SVG flag CDN URL or inline SVG metadata.
 */
export function flagSvg(countryIso2: string): string {
  if (!countryIso2) return "";
  const code = countryIso2.toLowerCase();
  return `https://flagcdn.com/${code}.svg`;
}

// Names used in the documentation at worldkit.in

/** Flag emoji for an ISO2 code. */
export const getFlagEmoji = flagEmoji;

/** URL of a flag SVG from the flag-icons set, in a 4:3 or 1:1 ratio. */
export function getFlagUrl(
  countryIso2: string,
  ratio: "4x3" | "1x1" = "4x3",
): string {
  if (!countryIso2 || countryIso2.length !== 2) return "";
  return `https://cdn.jsdelivr.net/npm/flag-icons@7.8.0/flags/${ratio}/${countryIso2.toLowerCase()}.svg`;
}
