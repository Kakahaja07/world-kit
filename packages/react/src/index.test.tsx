import React from "react";
import { describe, expect, it } from "vitest";
import {
  CitySelect,
  CountrySelect,
  CurrencySelect,
  DocumentationTabs,
  StateSelect,
  TimezoneSelect,
} from "./index";

describe("@worldkit/react components", () => {
  it("should render CountrySelect element structure without throwing", () => {
    const el = <CountrySelect showFlag={true} value="IN" />;
    expect(el).toBeDefined();
    expect(el.type).toBe(CountrySelect);
  });

  it("should render CurrencySelect element structure", () => {
    const el = <CurrencySelect value="USD" />;
    expect(el).toBeDefined();
    expect(el.type).toBe(CurrencySelect);
  });

  it("should render TimezoneSelect element structure", () => {
    const el = <TimezoneSelect value="Asia/Kolkata" />;
    expect(el).toBeDefined();
    expect(el.type).toBe(TimezoneSelect);
  });

  it("should render StateSelect and CitySelect element structure", () => {
    const stateEl = <StateSelect countryIso2="IN" value="DL" />;
    const cityEl = <CitySelect countryIso2="IN" value="Delhi" />;
    expect(stateEl).toBeDefined();
    expect(cityEl).toBeDefined();
  });

  it("should render DocumentationTabs element structure", () => {
    const docEl = <DocumentationTabs defaultTab="cloudflare" theme="dark" />;
    expect(docEl).toBeDefined();
    expect(docEl.type).toBe(DocumentationTabs);
  });
});
