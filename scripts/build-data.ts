import fs from "node:fs";
import path from "node:path";

// Raw Dataset Structures
export interface RawCountry {
  id: number;
  iso2: string;
  iso3: string;
  numeric: string;
  name: string;
  nativeName: string;
  capital: string;
  continent: string;
  region: string;
  subregion: string;
  currency: string;
  currencyName: string;
  currencySymbol: string;
  languages: string[];
  phone: number;
  mobileLength: number;
  timezones: string[];
  emoji: string;
  postal: string;
  driving: "right" | "left";
  weekStart: "monday" | "sunday" | "saturday";
}

export interface RawState {
  code: string;
  name: string;
  countryIso2: string;
  type?: string;
}

export interface RawCity {
  id: number;
  name: string;
  countryIso2: string;
  stateCode?: string;
  latitude: number;
  longitude: number;
}

console.log("Building @worldkit optimized data packages...");
