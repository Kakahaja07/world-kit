import { describe, expect, it } from "vitest";
import { world } from "@worldkit/core";

describe("@worldkit/cli helpers", () => {
  it("should query data backing CLI commands accurately", () => {
    const countries = world.countries();
    expect(countries.length).toBeGreaterThan(0);

    const info = world.country("US");
    expect(info?.name).toBe("United States");

    const searchResults = world.search("india");
    expect(searchResults.length).toBeGreaterThan(0);

    const validPhone = world.validatePhone("+919876543210", "IN");
    expect(validPhone).toBe(true);
  });
});
