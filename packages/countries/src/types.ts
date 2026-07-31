export interface Country {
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
