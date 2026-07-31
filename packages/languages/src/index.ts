import { country } from "@worldkit/countries";
import { LANGUAGES_LIST, type LanguageData } from "@worldkit/data";

export interface Language {
  code: string;
  name: string;
  nativeName: string;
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
