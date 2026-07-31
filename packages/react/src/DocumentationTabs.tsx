import { countries, country } from "@worldkit/countries";
import { currencies, currency } from "@worldkit/currencies";
import { formatCurrency, formatPhone } from "@worldkit/formatters";
import { search } from "@worldkit/search";
import {
  validatePhone,
  validatePostalCode,
  validateVat,
} from "@worldkit/validators";
import React, { useState } from "react";
import {
  CitySelect,
  CountrySelect,
  CurrencySelect,
  StateSelect,
  TimezoneSelect,
} from "./index";

export interface DocumentationTabsProps {
  defaultTab?: "cloudflare" | "core" | "react" | "search" | "validators";
  className?: string;
  theme?: "dark" | "light";
}

export function DocumentationTabs({
  defaultTab = "cloudflare",
  className = "",
  theme = "dark",
}: DocumentationTabsProps) {
  const [activeTab, setActiveTab] = useState<
    "cloudflare" | "core" | "react" | "search" | "validators"
  >(defaultTab);

  // Interactive Simulator States
  // Cloudflare Worker Sim
  const [cfCountry, setCfCountry] = useState<string>("JP");
  const [cfPhone, setCfPhone] = useState<string>("+819012345678");

  // React Components Sim
  const [selectedCountry, setSelectedCountry] = useState<string>("US");
  const [selectedState, setSelectedState] = useState<string>("CA");
  const [selectedCity, setSelectedCity] = useState<string>("");
  const [selectedTz, setSelectedTz] = useState<string>("");
  const [selectedCurrency, setSelectedCurrency] = useState<string>("USD");

  // Search Sim
  const [searchQuery, setSearchQuery] = useState<string>("Tokyo");

  // Validator Sim
  const [valPhone, setValPhone] = useState<string>("+14155552671");
  const [valCountry, setValCountry] = useState<string>("US");
  const [valPostal, setValPostal] = useState<string>("90210");
  const [valVat, setValVat] = useState<string>("DE123456789");

  const isDark = theme === "dark";

  // Compute Cloudflare Sim response
  const cfCountryObj = country(cfCountry);
  const cfCurrObj = cfCountryObj ? currency(cfCountryObj.currency) : null;
  const cfPhoneValid = validatePhone(cfPhone, cfCountry);
  const cfPhoneFormatted = formatPhone(cfPhone, cfCountry);

  // Compute Search Sim results
  const searchResults = search(searchQuery, { limit: 8 });

  const containerBg = isDark
    ? "bg-slate-900 text-slate-100 border-slate-800"
    : "bg-white text-slate-900 border-slate-200";
  const navBg = isDark
    ? "bg-slate-950/80 border-slate-800"
    : "bg-slate-100 border-slate-200";
  const activeTabClass = isDark
    ? "bg-cyan-500/20 text-cyan-400 border-cyan-500 font-semibold"
    : "bg-white text-cyan-700 border-cyan-600 font-semibold shadow-sm";
  const inactiveTabClass = isDark
    ? "text-slate-400 hover:text-slate-200 hover:bg-slate-800/50"
    : "text-slate-600 hover:text-slate-900 hover:bg-slate-200/60";
  const cardBg = isDark
    ? "bg-slate-950/60 border-slate-800"
    : "bg-slate-50 border-slate-200";
  const codeBg = isDark
    ? "bg-slate-950 text-cyan-300 border-slate-800"
    : "bg-slate-900 text-cyan-300 border-slate-800";

  return (
    <div
      className={`w-full rounded-xl border shadow-xl overflow-hidden font-sans ${containerBg} ${className}`}
    >
      {/* HEADER / NAVIGATION BAR */}
      <div
        className={`flex flex-wrap items-center justify-between px-4 py-3 border-b ${navBg}`}
      >
        <div className="flex items-center space-x-2">
          <span className="flex h-3 w-3 rounded-full bg-cyan-400 animate-pulse"></span>
          <span className="font-bold tracking-tight text-sm uppercase">
            WorldKit Documentation & Showcase
          </span>
        </div>
        <div className="flex flex-wrap gap-1 mt-2 sm:mt-0">
          <button
            onClick={() => setActiveTab("cloudflare")}
            className={`px-3 py-1.5 rounded-lg text-xs transition-all border ${
              activeTab === "cloudflare" ? activeTabClass : inactiveTabClass
            }`}
          >
            ⚡ Cloudflare Workers
          </button>
          <button
            onClick={() => setActiveTab("core")}
            className={`px-3 py-1.5 rounded-lg text-xs transition-all border ${
              activeTab === "core" ? activeTabClass : inactiveTabClass
            }`}
          >
            🚀 Core API
          </button>
          <button
            onClick={() => setActiveTab("react")}
            className={`px-3 py-1.5 rounded-lg text-xs transition-all border ${
              activeTab === "react" ? activeTabClass : inactiveTabClass
            }`}
          >
            ⚛️ React Selects
          </button>
          <button
            onClick={() => setActiveTab("search")}
            className={`px-3 py-1.5 rounded-lg text-xs transition-all border ${
              activeTab === "search" ? activeTabClass : inactiveTabClass
            }`}
          >
            🔍 Instant Search
          </button>
          <button
            onClick={() => setActiveTab("validators")}
            className={`px-3 py-1.5 rounded-lg text-xs transition-all border ${
              activeTab === "validators" ? activeTabClass : inactiveTabClass
            }`}
          >
            🛡️ Validation & Formatting
          </button>
        </div>
      </div>

      {/* TAB CONTENT BODY */}
      <div className="p-5">
        {/* TAB 1: CLOUDFLARE WORKERS & EDGE RUNTIMES */}
        {activeTab === "cloudflare" && (
          <div className="space-y-6 animate-fadeIn">
            <div>
              <h3 className="text-lg font-bold text-cyan-400 flex items-center gap-2">
                <span>⚡ Cloudflare Workers & Edge Runtime Integration</span>
              </h3>
              <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                WorldKit has zero node-native dependencies (`fs`, `net`,
                `path`). It runs natively inside Cloudflare Workers, Vercel
                Edge, Deno, and Bun with <strong>O(1) lookups</strong> and zero
                cold-start delay.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* CODE EXAMPLE */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-mono text-slate-400 px-1">
                  <span>worker.ts (Cloudflare Workers)</span>
                  <span className="text-emerald-400">
                    Zero Latency • Edge Ready
                  </span>
                </div>
                <pre
                  className={`p-4 rounded-lg text-xs font-mono overflow-x-auto leading-relaxed border ${codeBg}`}
                >
                  {`import { country, currency, validatePhone, formatPhone } from "@worldkit/core";

export default {
  async fetch(request: Request): Promise<Response> {
    // 1. Read edge geolocation header from Cloudflare
    const cfCountry = request.cf?.country as string || "US";

    // 2. Instant O(1) metadata resolution (< 0.1ms)
    const countryData = country(cfCountry);
    const currencyData = countryData ? currency(countryData.currency) : null;

    // 3. Example phone validation at edge
    const samplePhone = "+819012345678";
    const isValid = validatePhone(samplePhone, cfCountry);

    return Response.json({
      edgeRegion: cfCountry,
      country: countryData?.name,
      flag: countryData?.emoji,
      currency: currencyData?.code,
      symbol: currencyData?.symbol,
      phoneValid: isValid,
      formattedPhone: formatPhone(samplePhone, cfCountry)
    });
  }
};`}
                </pre>
              </div>

              {/* INTERACTIVE WORKER SIMULATOR WIDGET */}
              <div className={`p-4 rounded-lg border space-y-4 ${cardBg}`}>
                <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-cyan-400">
                    Interactive Edge Simulator
                  </span>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-cyan-950 text-cyan-300 font-mono">
                    Cloudflare V8 Runtime
                  </span>
                </div>

                <div className="space-y-3 text-xs">
                  <div>
                    <label className="block text-slate-400 mb-1 font-mono text-[11px]">
                      Simulated `request.cf.country`:
                    </label>
                    <select
                      value={cfCountry}
                      onChange={(e) => setCfCountry(e.target.value)}
                      className="w-full bg-slate-900 border border-slate-700 rounded p-2 text-slate-200 focus:border-cyan-500 focus:outline-none"
                    >
                      {countries().map((c) => (
                        <option key={c.iso2} value={c.iso2}>
                          {c.emoji} {c.name} ({c.iso2})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-slate-400 mb-1 font-mono text-[11px]">
                      Simulated User Input Phone:
                    </label>
                    <input
                      type="text"
                      value={cfPhone}
                      onChange={(e) => setCfPhone(e.target.value)}
                      className="w-full bg-slate-900 border border-slate-700 rounded p-2 text-slate-200 font-mono focus:border-cyan-500 focus:outline-none"
                    />
                  </div>

                  <div className="pt-2">
                    <span className="block text-[11px] font-mono text-slate-400 mb-1">
                      Worker Edge JSON Output:
                    </span>
                    <pre className="p-3 rounded bg-slate-950 border border-slate-800 text-[11px] font-mono text-emerald-400 overflow-x-auto">
                      {JSON.stringify(
                        {
                          cfCountry,
                          name: cfCountryObj?.name,
                          nativeName: cfCountryObj?.nativeName,
                          flag: cfCountryObj?.emoji,
                          currency: cfCurrObj?.code,
                          symbol: cfCurrObj?.symbol,
                          phoneCode: `+${cfCountryObj?.phone}`,
                          phoneValid: cfPhoneValid,
                          formattedPhone: cfPhoneFormatted,
                          executionTimeMs: "< 0.05ms",
                        },
                        null,
                        2,
                      )}
                    </pre>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: CORE API */}
        {activeTab === "core" && (
          <div className="space-y-6 animate-fadeIn">
            <div>
              <h3 className="text-lg font-bold text-cyan-400">
                🚀 `@worldkit/core` & Modular Packages
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                Import from `@worldkit/core` or pick individual tree-shakeable
                packages like `@worldkit/countries` or `@worldkit/currencies`.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className={`p-4 rounded-lg border space-y-2 ${cardBg}`}>
                <h4 className="font-bold text-slate-200 font-mono">
                  1. Country Lookup (`country`)
                </h4>
                <p className="text-slate-400 text-[11px]">
                  Lookup by ISO2 ("US"), ISO3 ("USA"), or full name ("Germany").
                </p>
                <pre
                  className={`p-2.5 rounded text-[11px] font-mono overflow-x-auto ${codeBg}`}
                >
                  {`import { country } from "@worldkit/countries";
const jp = country("JP");
// { iso2: "JP", name: "Japan", currency: "JPY", phone: "81", emoji: "🇯🇵" }`}
                </pre>
              </div>

              <div className={`p-4 rounded-lg border space-y-2 ${cardBg}`}>
                <h4 className="font-bold text-slate-200 font-mono">
                  2. Currency Data (`currency`)
                </h4>
                <p className="text-slate-400 text-[11px]">
                  Get currency info by code ("EUR") or country ("DE").
                </p>
                <pre
                  className={`p-2.5 rounded text-[11px] font-mono overflow-x-auto ${codeBg}`}
                >
                  {`import { currency, currencyByCountry } from "@worldkit/currencies";
const eur = currency("EUR");
const inr = currencyByCountry("IN");`}
                </pre>
              </div>

              <div className={`p-4 rounded-lg border space-y-2 ${cardBg}`}>
                <h4 className="font-bold text-slate-200 font-mono">
                  3. States & Subdivisions (`states`)
                </h4>
                <p className="text-slate-400 text-[11px]">
                  Fetch states/provinces filtered by country ISO2 code.
                </p>
                <pre
                  className={`p-2.5 rounded text-[11px] font-mono overflow-x-auto ${codeBg}`}
                >
                  {`import { states } from "@worldkit/states";
const usStates = states("US"); // [{ name: "California", code: "CA" }, ...]`}
                </pre>
              </div>

              <div className={`p-4 rounded-lg border space-y-2 ${cardBg}`}>
                <h4 className="font-bold text-slate-200 font-mono">
                  4. Timezones (`timezones`)
                </h4>
                <p className="text-slate-400 text-[11px]">
                  Retrieve UTC offsets and timezone mappings for 400+ zones.
                </p>
                <pre
                  className={`p-2.5 rounded text-[11px] font-mono overflow-x-auto ${codeBg}`}
                >
                  {`import { utcOffset } from "@worldkit/timezone";
const offset = utcOffset("Asia/Tokyo"); // "+09:00"`}
                </pre>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: REACT UI CONTROLS */}
        {activeTab === "react" && (
          <div className="space-y-6 animate-fadeIn">
            <div>
              <h3 className="text-lg font-bold text-cyan-400">
                ⚛️ `@worldkit/react` UI Components
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                Zero-config, styled or unstyled React dropdowns for countries,
                states, cities, timezones, and currencies.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">
                    CountrySelect Component:
                  </label>
                  <CountrySelect
                    value={selectedCountry}
                    onChange={(e) => {
                      setSelectedCountry(e.target.value);
                      setSelectedState("");
                      setSelectedCity("");
                    }}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2.5 text-xs text-slate-100 focus:border-cyan-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">
                    StateSelect Component (Filtered by {selectedCountry}):
                  </label>
                  <StateSelect
                    countryIso2={selectedCountry}
                    value={selectedState}
                    onChange={(e) => setSelectedState(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2.5 text-xs text-slate-100 focus:border-cyan-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">
                    CitySelect Component:
                  </label>
                  <CitySelect
                    countryIso2={selectedCountry}
                    value={selectedCity}
                    onChange={(e) => setSelectedCity(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2.5 text-xs text-slate-100 focus:border-cyan-500 focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1">
                      CurrencySelect:
                    </label>
                    <CurrencySelect
                      value={selectedCurrency}
                      onChange={(e) => setSelectedCurrency(e.target.value)}
                      className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-xs text-slate-100 focus:border-cyan-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1">
                      TimezoneSelect:
                    </label>
                    <TimezoneSelect
                      value={selectedTz}
                      onChange={(e) => setSelectedTz(e.target.value)}
                      className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-xs text-slate-100 focus:border-cyan-500 focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <span className="text-xs font-mono text-slate-400">
                  JSX Example:
                </span>
                <pre
                  className={`p-4 rounded-lg text-xs font-mono overflow-x-auto leading-relaxed border ${codeBg}`}
                >
                  {`import {
  CountrySelect,
  StateSelect,
  CitySelect,
  CurrencySelect
} from "@worldkit/react";

export function AddressForm() {
  const [country, setCountry] = useState("US");
  const [state, setState] = useState("CA");

  return (
    <div>
      <CountrySelect
        value={country}
        onChange={(e) => setCountry(e.target.value)}
      />
      <StateSelect
        countryIso2={country}
        value={state}
        onChange={(e) => setState(e.target.value)}
      />
      <CurrencySelect placeholder="Select currency..." />
    </div>
  );
}`}
                </pre>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: INSTANT SEARCH */}
        {activeTab === "search" && (
          <div className="space-y-6 animate-fadeIn">
            <div>
              <h3 className="text-lg font-bold text-cyan-400">
                🔍 `@worldkit/search` Engine
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                Unified fuzzy multi-entity search engine (&lt; 3ms query time)
                across countries, currencies, cities, and languages.
              </p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-mono text-slate-300 mb-1">
                  Try Search Query:
                </label>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="e.g. Tokyo, USD, Germany, JPY, Paris..."
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-sm text-slate-100 focus:border-cyan-500 focus:outline-none font-mono"
                />
              </div>

              <div className="space-y-2">
                <span className="text-xs font-bold text-slate-400">
                  Search Results ({searchResults.length}):
                </span>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  {searchResults.map((r, i) => (
                    <div
                      key={`${r.type}-${r.id}-${i}`}
                      className={`p-3 rounded-lg border flex items-center justify-between text-xs ${cardBg}`}
                    >
                      <div className="space-y-0.5">
                        <div className="flex items-center gap-2 font-bold text-slate-200">
                          <span>{r.name}</span>
                          <span className="text-[10px] px-1.5 py-0.5 rounded bg-cyan-950 text-cyan-300 uppercase font-mono">
                            {r.type}
                          </span>
                        </div>
                        <div className="text-[11px] font-mono text-slate-400">
                          ID / Code: {r.code || r.id}
                        </div>
                      </div>
                      <div className="text-right">
                        <span className="text-xs font-mono font-bold text-emerald-400">
                          Score: {r.score}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 5: VALIDATION & FORMATTING */}
        {activeTab === "validators" && (
          <div className="space-y-6 animate-fadeIn">
            <div>
              <h3 className="text-lg font-bold text-cyan-400">
                🛡️ Validation & Formatting Utilities
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                E.164 phone validation, EU VAT verification, postal code rule
                matching, and currency formatting.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
              <div className={`p-4 rounded-lg border space-y-3 ${cardBg}`}>
                <h4 className="font-bold text-slate-200 font-mono">
                  Phone Number Validation & Formatting
                </h4>
                <div>
                  <label className="block text-slate-400 text-[11px] mb-1">
                    Phone Number:
                  </label>
                  <input
                    type="text"
                    value={valPhone}
                    onChange={(e) => setValPhone(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-700 rounded p-2 text-slate-100 font-mono"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 text-[11px] mb-1">
                    Country Iso2:
                  </label>
                  <input
                    type="text"
                    value={valCountry}
                    onChange={(e) =>
                      setValCountry(e.target.value.toUpperCase())
                    }
                    className="w-full bg-slate-900 border border-slate-700 rounded p-2 text-slate-100 font-mono"
                  />
                </div>
                <div className="p-3 rounded bg-slate-950 border border-slate-800 font-mono text-[11px] space-y-1">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Valid E.164:</span>
                    <span
                      className={
                        validatePhone(valPhone, valCountry)
                          ? "text-emerald-400 font-bold"
                          : "text-rose-400 font-bold"
                      }
                    >
                      {validatePhone(valPhone, valCountry)
                        ? "✓ Valid"
                        : "✗ Invalid"}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Formatted:</span>
                    <span className="text-cyan-300 font-bold">
                      {formatPhone(valPhone, valCountry)}
                    </span>
                  </div>
                </div>
              </div>

              <div className={`p-4 rounded-lg border space-y-3 ${cardBg}`}>
                <h4 className="font-bold text-slate-200 font-mono">
                  Postal Code & VAT Validation
                </h4>
                <div>
                  <label className="block text-slate-400 text-[11px] mb-1">
                    Postal Code ({valCountry}):
                  </label>
                  <input
                    type="text"
                    value={valPostal}
                    onChange={(e) => setValPostal(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-700 rounded p-2 text-slate-100 font-mono"
                  />
                  <span className="text-[10px] font-mono text-slate-400 mt-1 block">
                    Valid:{" "}
                    {validatePostalCode(valPostal, valCountry)
                      ? "✓ Yes"
                      : "✗ No"}
                  </span>
                </div>
                <div>
                  <label className="block text-slate-400 text-[11px] mb-1">
                    VAT Number:
                  </label>
                  <input
                    type="text"
                    value={valVat}
                    onChange={(e) => setValVat(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-700 rounded p-2 text-slate-100 font-mono"
                  />
                  <span className="text-[10px] font-mono text-slate-400 mt-1 block">
                    Valid VAT:{" "}
                    {validateVat(valVat) ? "✓ Valid EU VAT" : "✗ Invalid"}
                  </span>
                </div>
                <div>
                  <span className="block text-[11px] font-mono text-slate-400">
                    Currency Formatting Example:
                  </span>
                  <div className="p-2 rounded bg-slate-950 border border-slate-800 font-mono text-emerald-400 text-xs mt-1">
                    {formatCurrency(1299.99, "USD", "en-US")} /{" "}
                    {formatCurrency(1299.99, "EUR", "de-DE")}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
