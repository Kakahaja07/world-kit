import fs from "node:fs";
import { describe, expect, it } from "vitest";
import { hasPostalData, lookupPostalCode, postalDataCountries } from "./index";

// The country files are generated (pnpm fetch-postal && pnpm generate-postal), not in git
const generated = fs.existsSync(
  new URL("../countries/IN.mjs", import.meta.url),
);

// Country files are megabytes; vitest transforms each before running it
describe.skipIf(!generated)(
  "@worldkit/postal-data",
  { timeout: 60_000 },
  () => {
    it("covers about 120 countries", async () => {
      const countries = postalDataCountries();
      expect(Object.keys(countries).length).toBeGreaterThanOrEqual(120);
      expect(countries.IN).toBeGreaterThanOrEqual(19000); // India Post's PIN codes
      expect(countries.US).toBeGreaterThanOrEqual(40000);
      expect(hasPostalData("in")).toBe(true);
      expect(hasPostalData("ZZ")).toBe(false);
    });

    it("looks up an Indian PIN code", async () => {
      const [place] = await lookupPostalCode("560001", "IN");
      expect(place.places).toContain("Bangalore G.P.O.");
      expect(place.district).toBe("Bengaluru");
      expect(place.state).toBe("Karnataka");
      expect(place.stateCode).toBe("KA");
      expect(place.lat).toBeGreaterThan(12);
    });

    it("looks up codes in their own formats", async () => {
      const [beverly] = await lookupPostalCode("90210", "US");
      expect(beverly.places).toContain("Beverly Hills");
      expect(beverly.stateCode).toBe("CA");
      expect((await lookupPostalCode("10115", "DE"))[0].stateCode).toBe("BE");
      expect((await lookupPostalCode("1000001", "JP")).length).toBeGreaterThan(
        0,
      ); // "100-0001" without the dash
      expect((await lookupPostalCode("75001", "FR"))[0].places).toContain(
        "Paris 01",
      );
    });

    it("falls back to the outward code where only that is published", async () => {
      const [westminster] = await lookupPostalCode("SW1A 1AA", "GB");
      expect(westminster.postalCode).toBe("SW1A");
      expect(westminster.stateCode).toBe("ENG");
      expect((await lookupPostalCode("M5V 3L9", "CA"))[0].postalCode).toBe(
        "M5V",
      );
    });

    it("returns nothing for unknown codes and countries", async () => {
      expect(await lookupPostalCode("000000", "IN")).toEqual([]);
      expect(await lookupPostalCode("12345", "ZZ")).toEqual([]);
      expect(await lookupPostalCode("", "IN")).toEqual([]);
    });
  },
);
