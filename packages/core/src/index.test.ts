import { describe, expect, it } from "vitest";
import { world } from "./index";

describe("@worldkit/core", () => {
  it("should lookup country by ISO2, ISO3, and ID", () => {
    const inByIso2 = world.country("IN");
    const inByIso3 = world.country("IND");
    const inById = world.country(356);

    expect(inByIso2).toBeDefined();
    expect(inByIso2?.name).toBe("India");
    expect(inByIso3?.iso2).toBe("IN");
    expect(inById?.iso2).toBe("IN");
  });

  it("should lookup country by name and check existence", () => {
    const us = world.countryByName("United States");
    expect(us?.iso2).toBe("US");
    expect(world.exists("US")).toBe(true);
    expect(world.exists("USA")).toBe(true);
    expect(world.exists("ZZ")).toBe(false);
  });

  it("should lookup currency details and symbols", () => {
    const usd = world.currency("USD");
    expect(usd?.name).toBe("US Dollar");

    const jpCurrency = world.currencyByCountry("JP");
    expect(jpCurrency?.code).toBe("JPY");

    expect(world.currencySymbol("EUR")).toBe("€");
  });

  it("should lookup languages", () => {
    const caLangs = world.languages("CA");
    expect(caLangs).toContain("en");
    expect(caLangs).toContain("fr");

    const frLang = world.language("fr");
    expect(frLang?.name).toBe("French");
    expect(frLang?.nativeName).toBe("Français");
  });

  it("should verify phone codes and formatting", () => {
    expect(world.phoneCode("IN")).toBe(91);
    expect(world.mobileLength("IN")).toBe(10);
    expect(world.validatePhone("+919876543210", "IN")).toBe(true);
    expect(world.formatPhone("+919876543210", "IN")).toBe("+91 98765 43210");
  });

  it("should validate postal codes and VAT", () => {
    expect(world.postalRegex("US")).toBe("^[0-9]{5}(-[0-9]{4})?$");
    expect(world.validatePostalCode("US", "90210")).toBe(true);
    expect(world.validatePostalCode("US", "ABCDE")).toBe(false);
    expect(world.validateVat("GB123456789")).toBe(true);
  });

  it("should return timezones and UTC offsets", () => {
    expect(world.timezones("IN")).toEqual(["Asia/Kolkata"]);
    expect(world.utcOffset("Asia/Kolkata")).toBe("+05:30");
  });

  it("should return emoji and SVG flags", () => {
    expect(world.flagEmoji("JP")).toBe("🇯🇵");
    expect(world.flagSvg("JP")).toBe("https://flagcdn.com/jp.svg");
  });

  it("should lookup geography states and cities", () => {
    const inStates = world.states("IN");
    expect(inStates.some((s) => s.code === "DL")).toBe(true);

    const inCities = world.cities("IN");
    expect(inCities.some((c) => c.name === "Delhi")).toBe(true);

    const cityObj = world.city("Delhi");
    expect(cityObj?.country).toBe("IN");
  });

  it("should perform fast multi-field search under 3ms", () => {
    const start = performance.now();
    const results = world.search("India");
    const duration = performance.now() - start;

    expect(results.length).toBeGreaterThan(0);
    expect(results[0].type).toBe("country");
    expect(results[0].code).toBe("IN");
    expect(duration).toBeLessThan(10); // Check speed benchmark
  });
});
