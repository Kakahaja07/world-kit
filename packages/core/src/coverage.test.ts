import {
  CITIES_LIST,
  COMPACT_COUNTRIES,
  CURRENCIES_LIST,
  LANGUAGES_LIST,
  STATES_LIST,
  TIMEZONES_LIST,
  loadDataset,
} from "@worldkit/data";
import { describe, expect, it } from "vitest";
import { createIndex, normalize, world } from "./index";

// Territories with no permanent population: no currency, language or phone plan
const UNINHABITED = new Set(["AQ", "BV", "GS", "HM", "TF", "UM"]);

describe("data coverage", () => {
  it("has every ISO 3166-1 country once", () => {
    expect(COMPACT_COUNTRIES).toHaveLength(249);
    expect(new Set(COMPACT_COUNTRIES.map((c) => c.i2)).size).toBe(249);
    expect(new Set(COMPACT_COUNTRIES.map((c) => c.i3)).size).toBe(249);
    for (const c of COMPACT_COUNTRIES) {
      expect(c.i2).toMatch(/^[A-Z]{2}$/);
      expect(c.i3).toMatch(/^[A-Z]{3}$/);
      expect(c.num).toMatch(/^\d{3}$/);
      expect(c.n).not.toBe("");
    }
  });

  it("has full currency, language and time zone tables", () => {
    expect(CURRENCIES_LIST.length).toBeGreaterThanOrEqual(150);
    expect(LANGUAGES_LIST.length).toBeGreaterThanOrEqual(180);
    expect(TIMEZONES_LIST.length).toBeGreaterThanOrEqual(400);
  });

  it("gives every inhabited country a currency, language, calling code and time zone", () => {
    for (const c of COMPACT_COUNTRIES) {
      if (UNINHABITED.has(c.i2)) continue;
      expect(CURRENCIES_LIST[c.c], `${c.i2} currency`).toBeDefined();
      expect(c.l.length, `${c.i2} languages`).toBeGreaterThan(0);
      expect(c.p, `${c.i2} calling code`).toBeGreaterThan(0);
      expect(c.tz.length, `${c.i2} time zones`).toBeGreaterThan(0);
    }
  });

  it("only points at rows that exist", () => {
    for (const c of COMPACT_COUNTRIES) {
      for (const i of c.l) expect(LANGUAGES_LIST[i], c.i2).toBeDefined();
      for (const i of c.tz) expect(TIMEZONES_LIST[i], c.i2).toBeDefined();
    }
  });

  it("has postal patterns that compile", () => {
    const withPattern = COMPACT_COUNTRIES.filter((c) => c.post);
    expect(withPattern.length).toBeGreaterThanOrEqual(190);
    for (const c of withPattern)
      expect(() => new RegExp(c.post), c.i2).not.toThrow();
  });

  it("uses current IANA time zone names", () => {
    const names = TIMEZONES_LIST.map((z) => z.name);
    expect(names).toContain("Asia/Kolkata");
    expect(names).toContain("Europe/Kyiv");
    expect(names).not.toContain("Asia/Calcutta");
    expect(names).not.toContain("Europe/Kiev");
  });
});

describe("country details", () => {
  it("reads India from the sources", () => {
    const india = world.country("IN");
    expect(india?.currency).toBe("INR");
    expect(india?.timezones).toEqual(["Asia/Kolkata"]);
    expect(india?.phone).toBe(91);
    expect(world.mobileLength("IN")).toBe(10);
    expect(india?.driving).toBe("left");
  });

  it("lists the euro under its countries and the dollar's main country", () => {
    const eur = world.currency("EUR");
    for (const iso of ["DE", "FR", "HR", "BG", "IE"])
      expect(eur?.countries).toContain(iso);
    expect(world.currencyByCountry("US")?.code).toBe("USD");
    expect(world.currencyByCountry("EC")?.code).toBe("USD");
    expect(world.currencyByCountry("ZW")).toBeDefined();
  });

  it("starts the week on Friday in the Maldives", () => {
    expect(world.country("MV")?.weekStart).toBe("friday");
    expect(world.country("US")?.weekStart).toBe("sunday");
  });

  it("uses common country names", () => {
    expect(world.country("HK")?.name).toBe("Hong Kong");
    expect(world.country("KN")?.name).toBe("Saint Kitts and Nevis");
    expect(world.country("BA")?.name).toBe("Bosnia and Herzegovina");
  });
});

describe("fixed behaviour", () => {
  it("computes offsets with daylight saving", () => {
    expect(world.utcOffset("Asia/Kolkata")).toBe("+05:30");
    expect(
      world.utcOffset("America/New_York", new Date("2025-01-15T12:00:00Z")),
    ).toBe("-05:00");
    expect(
      world.utcOffset("America/New_York", new Date("2025-07-15T12:00:00Z")),
    ).toBe("-04:00");
    expect(world.utcOffset("Etc/UTC")).toBe("+00:00");
    expect(world.utcOffset("Not/AZone")).toBe("");
  });

  it("rejects postal codes for unknown countries", () => {
    expect(world.validatePostalCode("ZZ", "12345")).toBe(false);
    expect(world.validatePostalCode("QA", "anything")).toBe(true); // Qatar has no postal codes
    expect(world.validatePostalCode("IN", "560001")).toBe(true);
    expect(world.validatePostalCode("IN", "56001")).toBe(false);
    expect(world.validatePostalCode("GB", "SW1A 1AA")).toBe(true);
  });
});

describe("documented API names", () => {
  it("finds countries", () => {
    expect(world.getAllCountries()).toHaveLength(249);
    expect(world.getCountryByCode("IN")?.iso3).toBe("IND");
    expect(
      world
        .searchCountries("ind")
        .map((c) => c.iso2)
        .slice(0, 2),
    ).toEqual(["IN", "ID"]);
    expect(world.getCountriesByContinent("Asia").length).toBeGreaterThan(40);
    expect(world.isCountryCode("IND")).toBe(true);
  });

  it("reads currencies and languages", () => {
    expect(world.getCurrency("EUR")?.symbol).toBe("€");
    expect(world.getLanguage("ar")?.direction).toBe("rtl");
    expect(world.getLanguagesByCountry("CH").map((l) => l.code)).toEqual(
      expect.arrayContaining(["de", "fr", "it"]),
    );
  });

  it("parses phone numbers", () => {
    expect(world.parsePhone("9876543210", "IN").e164).toBe("+919876543210");
    expect(world.parsePhone("+44 7400 123456").countryCode).toBe("GB");
    expect(world.parsePhone("+1 415 555 0100").countryCode).toBe("US");
    expect(world.isValidPhone("123")).toBe(false);
    expect(world.isValidPhone("+919876543210")).toBe(true);
  });
});

describe("phone numbers (libphonenumber rules)", () => {
  it("formats numbers the way each country writes them", () => {
    expect(world.formatPhone("+14155550100")).toBe("+1 415 555 0100");
    expect(world.formatPhone("020 7946 0958", "GB")).toBe("+44 20 7946 0958");
    expect(world.formatPhone("030 901820", "DE")).toBe("+49 30 901820");
    expect(world.formatPhone("not a number")).toBe("not a number");
    const us = world.parsePhone("+1 415 555 0100");
    expect(us.formatted.national).toBe("(415) 555-0100");
    expect(us.formatted.uri).toBe("tel:+14155550100");
  });

  it("tells shared calling codes apart by prefix", () => {
    expect(world.parsePhone("+1 416 555 0123").countryCode).toBe("CA");
    expect(world.parsePhone("+7 701 234 5678").countryCode).toBe("KZ");
    expect(world.parsePhone("+7 912 345 6789").countryCode).toBe("RU");
  });

  it("validates against each country's real number patterns", () => {
    expect(world.validatePhone("+919876543210", "IN")).toBe(true);
    expect(world.validatePhone("+91987654321", "IN")).toBe(false); // one digit short
    expect(world.validatePhone("+14155550100", "CA")).toBe(false); // a US number, not Canadian
    expect(world.validatePhone("0091 98765 43210")).toBe(true);
    expect(world.validatePhone("98765 43210")).toBe(false); // national form needs a country
    expect(world.validatePhone("+919876543210", "ZZ")).toBe(false);
    expect(world.validatePhone("12345", "AQ")).toBe(false);
  });

  it("reports the kind of line", () => {
    expect(world.parsePhone("+919876543210").type).toBe("mobile");
    expect(world.parsePhone("+44 20 7946 0958").type).toBe("fixed_line");
    expect(world.parsePhone("+1 800 555 0199").type).toBe("toll_free");
  });

  it("formats as the user types", () => {
    expect(world.formatAsYouType("4155550", "US")).toBe("(415) 555-0");
    expect(world.formatAsYouType("+9198765")).toBe("+91 98765");
  });

  it("parses a valid number for every country libphonenumber covers", () => {
    let checked = 0;
    for (const c of world.countries()) {
      if (!c.phone || !c.mobileLength) continue;
      // A mobile-length run of a typical leading digit is not always valid, so only check the shape
      const parsed = world.parsePhone(
        `+${c.phone}${"1".repeat(c.mobileLength)}`,
      );
      expect(parsed.callingCode, c.iso2).toBe(`+${c.phone}`);
      checked++;
    }
    expect(checked).toBeGreaterThanOrEqual(240);
  });
});

describe("documented API names, continued", () => {
  it("keeps the original phone helpers", () => {
    expect(world.phoneCode("IN")).toBe(91);
    expect(world.mobileLength("IN")).toBe(10);
  });

  it("checks postal codes and time zones", () => {
    expect(world.isValidPostalCode("SW1A 1AA", "GB")).toBe(true);
    expect(world.getPostalFormat("US")?.format).toBe("#####-####");
    expect(world.getTimezonesByCountry("US").length).toBeGreaterThan(20);
    expect(
      world.getCurrentTime("Asia/Kolkata", new Date("2025-01-01T00:00:00Z")),
    ).toBe("05:30");
  });

  it("formats and flags", () => {
    expect(world.formatNumber(1234567, "en-IN")).toBe("12,34,567");
    expect(world.getFlagEmoji("BR")).toBe("🇧🇷");
    expect(world.getFlagUrl("JP", "1x1")).toMatch(/flags\/1x1\/jp\.svg$/);
  });

  it("normalizes, indexes and loads datasets", async () => {
    expect(normalize("Côte d'Ivoire")).toBe("cote d'ivoire");
    const index = createIndex(world.countries(), (c) => c.name);
    expect(index.get("cote d’ivoire")?.iso2).toBe("CI");
    expect((await loadDataset("currencies")).length).toBe(
      CURRENCIES_LIST.length,
    );
  });
});

describe("states and subdivisions", () => {
  it("has every current ISO 3166-2 code once, each with a name and type", () => {
    expect(STATES_LIST.length).toBeGreaterThanOrEqual(5000);
    const keys = STATES_LIST.map((s) => `${s.country}-${s.code}`);
    expect(new Set(keys).size).toBe(keys.length);
    for (const s of STATES_LIST) {
      expect(s.code, s.code).toMatch(/^[A-Z0-9]{1,3}$/);
      expect(s.name, s.code).not.toBe("");
      expect(s.type, `${s.country}-${s.code}`).toBeTruthy();
      if (s.parent)
        expect(keys, `${s.country}-${s.code}`).toContain(
          `${s.country}-${s.parent}`,
        );
    }
    expect(
      new Set(STATES_LIST.map((s) => s.country)).size,
    ).toBeGreaterThanOrEqual(195);
  });

  it("lists first-level subdivisions per country", () => {
    expect(world.states("IN")).toHaveLength(36);
    expect(world.states("US")).toHaveLength(51); // 50 states and DC; Puerto Rico, Guam… are countries
    expect(world.states("DE")).toHaveLength(16);
    expect(
      world
        .states("GB")
        .map((s) => s.code)
        .sort(),
    ).toEqual(["ENG", "NIR", "SCT", "WLS"]);
    expect(world.subdivisions("GB").length).toBeGreaterThan(200);
  });

  it("finds a subdivision by ISO code or name", () => {
    expect(world.getStateByCode("IN-KA")?.name).toBe("Karnataka");
    expect(world.getStateByCode("IN-DL")?.type).toBe("Union territory");
    expect(world.getStateByCode("GB-CMD")?.parent).toBe("ENG");
    expect(world.state("US", "california")?.code).toBe("CA");
    expect(world.state("US", "US-TX")?.name).toBe("Texas");
    expect(world.getStateByCode("XX-YY")).toBeUndefined();
    expect(world.getStateByCode("garbage")).toBeUndefined();
  });
});

describe("built-in cities", () => {
  it("has every capital and every city of 100,000+", () => {
    expect(CITIES_LIST.length).toBeGreaterThanOrEqual(5500);
    expect(new Set(CITIES_LIST.map((c) => c.id)).size).toBe(CITIES_LIST.length);
    expect(
      new Set(CITIES_LIST.map((c) => c.country)).size,
    ).toBeGreaterThanOrEqual(230);
    for (const c of CITIES_LIST) {
      expect(c.lat, c.name).toBeGreaterThanOrEqual(-90);
      expect(c.lng, c.name).toBeLessThanOrEqual(180);
      expect(c.timezone, c.name).toMatch(/\//);
    }
  });

  it("lists a country's cities largest first, with ISO state codes", () => {
    const india = world.getCitiesByCountry("IN");
    expect(india[0].name).toBe("Mumbai");
    expect(india[0].state).toBe("MH");
    expect(india.length).toBeGreaterThan(200);
    expect(world.cities("FR").some((c) => /^Paris \d/.test(c.name))).toBe(
      false,
    ); // no arrondissements
    expect(world.city("Bordeaux")?.state).toBe("NAQ");
  });

  it("finds cities by name and position", () => {
    expect(world.city("Paris")?.country).toBe("FR"); // the largest Paris
    expect(world.city("london")?.country).toBe("GB");
    expect(world.findNearestCity(48.85, 2.35)?.name).toBe("Paris");
    expect(world.findNearestCity(12.97, 77.59)?.name).toBe("Bengaluru");
  });
});
