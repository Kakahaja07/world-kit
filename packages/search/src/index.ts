import { cities } from "@worldkit/cities";
import { countries } from "@worldkit/countries";
import { currencies } from "@worldkit/currencies";
import { LANGUAGES_LIST } from "@worldkit/data";

export interface SearchResult {
  type: "country" | "currency" | "city" | "language";
  id: string | number;
  name: string;
  code?: string;
  item: any;
  score: number;
}

export interface SearchOptions {
  limit?: number;
  types?: Array<"country" | "currency" | "city" | "language">;
}

/**
 * Fast search (< 3ms target) across countries, currencies, cities, and languages.
 */
export function search(
  query: string,
  options: SearchOptions = {},
): SearchResult[] {
  if (!query || typeof query !== "string") return [];
  const q = query.trim().toLowerCase();
  if (!q) return [];

  const limit = options.limit ?? 20;
  const targetTypes = new Set(
    options.types ?? ["country", "currency", "city", "language"],
  );
  const results: SearchResult[] = [];

  // Search Countries
  if (targetTypes.has("country")) {
    for (const c of countries()) {
      let score = 0;
      const nameLower = c.name.toLowerCase();
      const iso2Lower = c.iso2.toLowerCase();
      const iso3Lower = c.iso3.toLowerCase();
      const nativeLower = c.nativeName.toLowerCase();

      if (iso2Lower === q || iso3Lower === q) score = 100;
      else if (nameLower === q) score = 95;
      else if (nameLower.startsWith(q)) score = 85;
      else if (nativeLower.startsWith(q)) score = 75;
      else if (nameLower.includes(q)) score = 50;

      if (score > 0) {
        results.push({
          type: "country",
          id: c.iso2,
          name: c.name,
          code: c.iso2,
          item: c,
          score,
        });
      }
    }
  }

  // Search Currencies
  if (targetTypes.has("currency")) {
    for (const curr of currencies()) {
      let score = 0;
      const codeLower = curr.code.toLowerCase();
      const nameLower = curr.name.toLowerCase();

      if (codeLower === q) score = 100;
      else if (nameLower === q) score = 95;
      else if (nameLower.startsWith(q) || codeLower.startsWith(q)) score = 80;
      else if (nameLower.includes(q)) score = 45;

      if (score > 0) {
        results.push({
          type: "currency",
          id: curr.code,
          name: curr.name,
          code: curr.code,
          item: curr,
          score,
        });
      }
    }
  }

  // Search Cities
  if (targetTypes.has("city")) {
    for (const ct of cities()) {
      let score = 0;
      const nameLower = ct.name.toLowerCase();

      if (nameLower === q) score = 90;
      else if (nameLower.startsWith(q)) score = 75;
      else if (nameLower.includes(q)) score = 40;

      if (score > 0) {
        results.push({
          type: "city",
          id: ct.id,
          name: ct.name,
          code: ct.country,
          item: ct,
          score,
        });
      }
    }
  }

  // Search Languages
  if (targetTypes.has("language")) {
    for (const lang of LANGUAGES_LIST) {
      let score = 0;
      const codeLower = lang.code.toLowerCase();
      const nameLower = lang.name.toLowerCase();

      if (codeLower === q) score = 95;
      else if (nameLower === q) score = 90;
      else if (nameLower.startsWith(q)) score = 70;

      if (score > 0) {
        results.push({
          type: "language",
          id: lang.code,
          name: lang.name,
          code: lang.code,
          item: lang,
          score,
        });
      }
    }
  }

  results.sort((a, b) => b.score - a.score);
  return results.slice(0, limit);
}

// Names used in the documentation at worldkit.in

/** Searches countries, currencies, cities and languages at once. */
export const searchAll = search;
