import fs from "node:fs";
import { describe, expect, it } from "vitest";
import {
  cityDataCountries,
  findNearestCity,
  hasCityData,
  loadCities,
  searchCities,
} from "./index";

// The country files are generated (pnpm fetch-cities && pnpm generate-cities), not in git
const generated = fs.existsSync(
  new URL("../countries/IN.mjs", import.meta.url),
);

// Country files are megabytes; vitest transforms each before running it
describe.skipIf(!generated)(
  "@worldkit/cities-data",
  { timeout: 60_000 },
  () => {
    it("covers every inhabited country", () => {
      const countries = cityDataCountries();
      expect(Object.keys(countries).length).toBeGreaterThanOrEqual(240);
      expect(countries.IN).toBeGreaterThan(5000);
      expect(hasCityData("in")).toBe(true);
      expect(hasCityData("ZZ")).toBe(false);
    });

    it("loads a country's cities, largest first", async () => {
      const india = await loadCities("IN");
      expect(india[0].name).toBe("Mumbai");
      expect(india[0].state).toBe("MH");
      expect(india[0].timezone).toBe("Asia/Kolkata");
      expect(
        india.every(
          (c, i) => i === 0 || india[i - 1].population >= c.population,
        ),
      ).toBe(true);
      expect(await loadCities("ZZ")).toEqual([]);
    });

    it("searches by name prefix, ignoring accents", async () => {
      const [sao] = await searchCities("sao pa", "BR");
      expect(sao.name).toBe("São Paulo");
      expect((await searchCities("Bengal", "IN"))[0].name).toBe("Bengaluru");
    });

    it("finds the nearest town", async () => {
      // GeoNames lists the arrondissements of Paris as places of their own
      expect((await findNearestCity(48.8566, 2.3522, "FR"))?.name).toMatch(
        /^Paris/,
      );
      expect((await findNearestCity(12.97, 77.59, "IN"))?.state).toBe("KA");
    });
  },
);
