export interface CompactCountry {
  i: number; // id
  i2: string; // iso2
  i3: string; // iso3
  num: string; // numeric
  n: string; // name
  nn: string; // nativeName
  cap: string; // capital
  cont: number; // continent index
  reg: string; // region
  subreg: string; // subregion
  c: number; // currency index
  l: number[]; // language indices
  p: number; // phone code
  ml: number; // mobile length
  tz: number[]; // timezone indices
  e: string; // emoji flag
  post: string; // postal regex pattern
  pf?: string; // postal format: # digit, @ letter (GeoNames notation)
  d: 0 | 1; // driving: 0=right, 1=left
  ws: 0 | 1 | 2 | 3; // weekStart: 0=monday, 1=sunday, 2=saturday, 3=friday
}

export interface CurrencyData {
  code: string;
  name: string;
  symbol: string;
  digits: number;
  countries: string[];
}

export interface LanguageData {
  code: string;
  name: string;
  nativeName: string;
  direction?: "ltr" | "rtl";
}

export interface TimezoneData {
  name: string;
  offset: string;
  offsetMinutes: number;
  country: string;
}

export interface StateData {
  /** ISO 3166-2 code without the country prefix: "KA" for IN-KA. */
  code: string;
  name: string;
  /** ISO2 of the country. */
  country: string;
  /** Kind of subdivision as ISO names it: "State", "Province", "Union territory"… */
  type?: string;
  /** Code of the subdivision this one belongs to, e.g. "ENG" for a county in GB-ENG. */
  parent?: string;
}

export interface CityData {
  /** GeoNames ID. */
  id: number;
  name: string;
  /** ISO2 of the country. */
  country: string;
  /** ISO 3166-2 code of the state without the country prefix, e.g. "MH". Absent if unknown. */
  state?: string;
  lat: number;
  lng: number;
  population?: number;
  /** IANA time zone, e.g. "Asia/Kolkata". */
  timezone?: string;
}
