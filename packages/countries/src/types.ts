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
  /** Shape of the postal code: # is a digit, @ a letter (e.g. "#####-####"). */
  postalFormat?: string;
  driving: "right" | "left";
  weekStart: "monday" | "sunday" | "saturday" | "friday";
}
