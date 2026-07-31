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
