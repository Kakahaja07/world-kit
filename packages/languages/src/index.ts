import { country } from "@worldkit/countries";
import { LANGUAGES_LIST, type LanguageData } from "@worldkit/data";

export interface Language {
  code: string;
  name: string;
  nativeName: string;
  direction?: "ltr" | "rtl";
}

const languageMap = new Map<string, Language>();

for (const lang of LANGUAGES_LIST) {
  languageMap.set(lang.code.toLowerCase(), lang);
}

/**
 * Get language details by ISO 639-1 language code (e.g. "fr", "hi").
 */
export function language(code: string): Language | undefined {
  if (!code) return undefined;
  return languageMap.get(code.trim().toLowerCase());
}

/**
 * Get list of official / spoken language codes for a given country ISO2 (e.g. "CA" -> ["en", "fr"]).
 */
export function languages(countryIso2: string): string[] {
  const c = country(countryIso2);
  return c ? c.languages : [];
}

// Names used in the documentation at worldkit.in

/** Language by ISO 639 code. */
export const getLanguage = language;

/** Official languages of a country, as language objects. */
export function getLanguagesByCountry(countryIso2: string): Language[] {
  return languages(countryIso2)
    .map((code) => language(code))
    .filter((l): l is Language => Boolean(l));
}
