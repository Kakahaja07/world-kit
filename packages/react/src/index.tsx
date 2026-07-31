import { cities } from "@worldkit/cities";
import { countries } from "@worldkit/countries";
import { currencies } from "@worldkit/currencies";
import { TIMEZONES_LIST } from "@worldkit/data";
import { states } from "@worldkit/states";
import type React from "react";

export interface BaseSelectProps
  extends React.SelectHTMLAttributes<HTMLSelectElement> {
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  placeholder?: string;
}

export interface CountrySelectProps extends BaseSelectProps {
  showFlag?: boolean;
}

export function CountrySelect({
  showFlag = true,
  placeholder = "Select a country...",
  className,
  ...props
}: CountrySelectProps) {
  const allCountries = countries();
  return (
    <select className={className} {...props}>
      {placeholder && <option value="">{placeholder}</option>}
      {allCountries.map((c) => (
        <option key={c.iso2} value={c.iso2}>
          {showFlag ? `${c.emoji} ` : ""}
          {c.name} ({c.iso2})
        </option>
      ))}
    </select>
  );
}

export interface StateSelectProps extends BaseSelectProps {
  countryIso2?: string;
}

export function StateSelect({
  countryIso2,
  placeholder = "Select a state...",
  className,
  ...props
}: StateSelectProps) {
  const allStates = states(countryIso2);
  return (
    <select className={className} {...props}>
      {placeholder && <option value="">{placeholder}</option>}
      {allStates.map((s) => (
        <option key={`${s.country}-${s.code}`} value={s.code}>
          {s.name} ({s.code})
        </option>
      ))}
    </select>
  );
}

export interface CitySelectProps extends BaseSelectProps {
  countryIso2?: string;
}

export function CitySelect({
  countryIso2,
  placeholder = "Select a city...",
  className,
  ...props
}: CitySelectProps) {
  const allCities = cities(countryIso2);
  return (
    <select className={className} {...props}>
      {placeholder && <option value="">{placeholder}</option>}
      {allCities.map((ct) => (
        <option key={ct.id} value={ct.name}>
          {ct.name}
        </option>
      ))}
    </select>
  );
}

export function TimezoneSelect({
  placeholder = "Select a timezone...",
  className,
  ...props
}: BaseSelectProps) {
  return (
    <select className={className} {...props}>
      {placeholder && <option value="">{placeholder}</option>}
      {TIMEZONES_LIST.map((tz) => (
        <option key={tz.name} value={tz.name}>
          (UTC {tz.offset}) {tz.name}
        </option>
      ))}
    </select>
  );
}

export function CurrencySelect({
  placeholder = "Select a currency...",
  className,
  ...props
}: BaseSelectProps) {
  const allCurrencies = currencies();
  return (
    <select className={className} {...props}>
      {placeholder && <option value="">{placeholder}</option>}
      {allCurrencies.map((curr) => (
        <option key={curr.code} value={curr.code}>
          {curr.code} - {curr.name} ({curr.symbol})
        </option>
      ))}
    </select>
  );
}

export * from "./DocumentationTabs";
