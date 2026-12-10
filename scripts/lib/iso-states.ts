/**
 * Links GeoNames state names to ISO 3166-2 codes, for the postal and city generators.
 *
 * GeoNames uses local names ("Hessen", "Aichi Ken") and its own numeric codes,
 * which collide with ISO's (GeoNames JP "01" is Aichi, ISO JP-01 is Hokkaido).
 * So match by name against CLDR's English and ISO's local names, and trust a
 * code only when it is letters, as GeoNames uses ISO letter codes (US "CA", DE "BY").
 * Names are normalised on both sides, so "Vinnytska" matches ISO's "Vinnytska oblast"
 * and "Departamento de Concepción" matches "Concepción".
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { STATES_LIST } from "../../packages/data/src/generated.ts";

const root = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "../..",
);

const norm = (s: string) =>
  s
    .replace(/\(.*?\)/g, " ")
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .replace(/ı/g, "i")
    .replace(/ł/g, "l")
    .replace(/ø/g, "o")
    .replace(/đ/g, "d")
    .replace(/ß/g, "ss")
    .replace(/&/g, "and")
    .replace(
      /^(land|state of|region of|province of|departamento de(l| la)?|depto de|provincia de|region de(l| la)?|region|provinsi|qarku i) /,
      "",
    )
    .replace(
      / (ken|to|fu|prefecture|province|region|state|oblast'?|voivodeship|county|aymag|nov\.)$/,
      "",
    )
    .replace(/[^a-z0-9]/g, "")
    .replace(/maakond$/, "maa");

const nameVariants = (s: string) => [s, ...s.split(" / ")];

const isoNames = new Map<string, string>(
  (
    JSON.parse(
      fs.readFileSync(
        path.join(root, "sources/iso-codes-iso_3166-2.json"),
        "utf8",
      ),
    )["3166-2"] as { code: string; name: string }[]
  ).map((s) => [s.code, s.name]),
);
// country -> normalized name -> code. First-level names win; lower levels fill in
// where GeoNames' "state" is a level down in ISO (Indonesian provinces).
const subdivisionNames = new Map<string, Map<string, string>>();
const firstLevelCodes = new Map<string, Set<string>>();
for (const s of [...STATES_LIST].sort(
  (a, b) => Number(!!a.parent) - Number(!!b.parent),
)) {
  const names = subdivisionNames.get(s.country) ?? new Map<string, string>();
  const local = isoNames.get(`${s.country}-${s.code}`);
  for (const n of local ? [s.name, local] : [s.name]) {
    if (!names.has(norm(n))) names.set(norm(n), s.code);
  }
  subdivisionNames.set(s.country, names);
  if (!s.parent) {
    firstLevelCodes.set(
      s.country,
      (firstLevelCodes.get(s.country) ?? new Set()).add(s.code),
    );
  }
}
// Names GeoNames translates where CLDR and ISO keep the local form
const ALIASES: Record<string, string> = {
  "FR:newaquitaine": "NAQ", // ISO and CLDR: Nouvelle-Aquitaine
};

export function isoStateCode(
  country: string,
  name: string,
  code: string,
): string {
  const alias = name ? ALIASES[`${country}:${norm(name)}`] : undefined;
  if (alias) return alias;
  for (const variant of name ? nameVariants(name) : []) {
    const byName = subdivisionNames.get(country)?.get(norm(variant));
    if (byName) return byName;
  }
  if (/^[A-Z]{1,3}$/.test(code) && firstLevelCodes.get(country)?.has(code))
    return code;
  return "";
}
