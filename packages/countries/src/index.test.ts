import { describe, expect, it } from "vitest";
import { countries, country, countryByName, exists } from "./index";

describe("@worldkit/countries", () => {
  it("should return all countries", () => {
    const list = countries();
    expect(list.length).toBeGreaterThan(15);
  });

  it("should lookup country by ISO2 code", () => {
    const jp = country("JP");
    expect(jp).toBeDefined();
    expect(jp?.name).toBe("Japan");
    expect(jp?.capital).toBe("Tokyo");
    expect(jp?.continent).toBe("Asia");
    expect(jp?.driving).toBe("left");
  });

  it("should lookup country by ISO3 code", () => {
    const gbr = country("GBR");
    expect(gbr).toBeDefined();
    expect(gbr?.iso2).toBe("GB");
    expect(gbr?.currency).toBe("GBP");
  });

  it("should lookup country by Numeric ID", () => {
    const ind = country(356);
    expect(ind).toBeDefined();
    expect(ind?.iso2).toBe("IN");
  });

  it("should lookup country by Name", () => {
    const de = countryByName("Germany");
    expect(de).toBeDefined();
    expect(de?.iso2).toBe("DE");
  });

  it("should check existence", () => {
    expect(exists("US")).toBe(true);
    expect(exists("CAN")).toBe(true);
    expect(exists("XX")).toBe(false);
  });
});
