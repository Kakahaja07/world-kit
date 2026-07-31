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
  d: 0 | 1; // driving: 0=right, 1=left
  ws: 0 | 1 | 2; // weekStart: 0=monday, 1=sunday, 2=saturday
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
}

export interface TimezoneData {
  name: string;
  offset: string;
  offsetMinutes: number;
  country: string;
}

export interface StateData {
  code: string;
  name: string;
  country: string;
  type?: string;
}

export interface CityData {
  id: number;
  name: string;
  country: string;
  state?: string;
  lat: number;
  lng: number;
}

// Master Deduplicated Tables
export const CONTINENTS = [
  "Africa",
  "Antarctica",
  "Asia",
  "Europe",
  "North America",
  "Oceania",
  "South America",
];

export const CURRENCIES_LIST: CurrencyData[] = [
  { code: "USD", name: "US Dollar", symbol: "$", digits: 2, countries: ["US", "EC", "SV", "ZW", "PR", "GU"] },
  { code: "EUR", name: "Euro", symbol: "€", digits: 2, countries: ["DE", "FR", "IT", "ES", "NL", "BE", "AT", "PT", "FI", "IE", "GR"] },
  { code: "INR", name: "Indian Rupee", symbol: "₹", digits: 2, countries: ["IN"] },
  { code: "GBP", name: "British Pound", symbol: "£", digits: 2, countries: ["GB"] },
  { code: "JPY", name: "Japanese Yen", symbol: "¥", digits: 0, countries: ["JP"] },
  { code: "CAD", name: "Canadian Dollar", symbol: "C$", digits: 2, countries: ["CA"] },
  { code: "AUD", name: "Australian Dollar", symbol: "A$", digits: 2, countries: ["AU"] },
  { code: "CNY", name: "Chinese Yuan", symbol: "¥", digits: 2, countries: ["CN"] },
  { code: "CHF", name: "Swiss Franc", symbol: "CHF", digits: 2, countries: ["CH", "LI"] },
  { code: "BRL", name: "Brazilian Real", symbol: "R$", digits: 2, countries: ["BR"] },
  { code: "RUB", name: "Russian Ruble", symbol: "₽", digits: 2, countries: ["RU"] },
  { code: "AED", name: "UAE Dirham", symbol: "د.إ", digits: 2, countries: ["AE"] },
  { code: "SGD", name: "Singapore Dollar", symbol: "S$", digits: 2, countries: ["SG"] },
  { code: "MXN", name: "Mexican Peso", symbol: "$", digits: 2, countries: ["MX"] },
  { code: "ZAR", name: "South African Rand", symbol: "R", digits: 2, countries: ["ZA"] },
  { code: "KRW", name: "South Korean Won", symbol: "₩", digits: 0, countries: ["KR"] },
  { code: "NZD", name: "New Zealand Dollar", symbol: "NZ$", digits: 2, countries: ["NZ"] },
  { code: "SEK", name: "Swedish Krona", symbol: "kr", digits: 2, countries: ["SE"] },
  { code: "NOK", name: "Norwegian Krone", symbol: "kr", digits: 2, countries: ["NO"] },
  { code: "TRY", name: "Turkish Lira", symbol: "₺", digits: 2, countries: ["TR"] },
  { code: "IDR", name: "Indonesian Rupiah", symbol: "Rp", digits: 2, countries: ["ID"] },
  { code: "SAR", name: "Saudi Riyal", symbol: "﷼", digits: 2, countries: ["SA"] },
  { code: "PLN", name: "Polish Zloty", symbol: "zł", digits: 2, countries: ["PL"] },
  { code: "THB", name: "Thai Baht", symbol: "฿", digits: 2, countries: ["TH"] },
  { code: "EGP", name: "Egyptian Pound", symbol: "E£", digits: 2, countries: ["EG"] },
];

export const LANGUAGES_LIST: LanguageData[] = [
  { code: "en", name: "English", nativeName: "English" },
  { code: "hi", name: "Hindi", nativeName: "हिन्दी" },
  { code: "es", name: "Spanish", nativeName: "Español" },
  { code: "fr", name: "French", nativeName: "Français" },
  { code: "de", name: "German", nativeName: "Deutsch" },
  { code: "ja", name: "Japanese", nativeName: "日本語" },
  { code: "zh", name: "Chinese", nativeName: "中文" },
  { code: "pt", name: "Portuguese", nativeName: "Português" },
  { code: "ru", name: "Russian", nativeName: "Русский" },
  { code: "ar", name: "Arabic", nativeName: "العربية" },
  { code: "it", name: "Italian", nativeName: "Italiano" },
  { code: "nl", name: "Dutch", nativeName: "Nederlands" },
  { code: "ko", name: "Korean", nativeName: "한국어" },
  { code: "sv", name: "Swedish", nativeName: "Svenska" },
  { code: "tr", name: "Turkish", nativeName: "Türkçe" },
  { code: "id", name: "Indonesian", nativeName: "Bahasa Indonesia" },
  { code: "pl", name: "Polish", nativeName: "Polski" },
  { code: "th", name: "Thai", nativeName: "ไทย" },
];

export const TIMEZONES_LIST: TimezoneData[] = [
  { name: "Asia/Kolkata", offset: "+05:30", offsetMinutes: 330, country: "IN" },
  { name: "America/New_York", offset: "-05:00", offsetMinutes: -300, country: "US" },
  { name: "America/Chicago", offset: "-06:00", offsetMinutes: -360, country: "US" },
  { name: "America/Denver", offset: "-07:00", offsetMinutes: -420, country: "US" },
  { name: "America/Los_Angeles", offset: "-08:00", offsetMinutes: -480, country: "US" },
  { name: "America/Toronto", offset: "-05:00", offsetMinutes: -300, country: "CA" },
  { name: "America/Vancouver", offset: "-08:00", offsetMinutes: -480, country: "CA" },
  { name: "Europe/London", offset: "+00:00", offsetMinutes: 0, country: "GB" },
  { name: "Europe/Paris", offset: "+01:00", offsetMinutes: 60, country: "FR" },
  { name: "Europe/Berlin", offset: "+01:00", offsetMinutes: 60, country: "DE" },
  { name: "Europe/Rome", offset: "+01:00", offsetMinutes: 60, country: "IT" },
  { name: "Europe/Madrid", offset: "+01:00", offsetMinutes: 60, country: "ES" },
  { name: "Asia/Tokyo", offset: "+09:00", offsetMinutes: 540, country: "JP" },
  { name: "Asia/Shanghai", offset: "+08:00", offsetMinutes: 480, country: "CN" },
  { name: "Asia/Dubai", offset: "+04:00", offsetMinutes: 240, country: "AE" },
  { name: "Asia/Singapore", offset: "+08:00", offsetMinutes: 480, country: "SG" },
  { name: "Australia/Sydney", offset: "+11:00", offsetMinutes: 660, country: "AU" },
  { name: "Australia/Melbourne", offset: "+11:00", offsetMinutes: 660, country: "AU" },
  { name: "America/Sao_Paulo", offset: "-03:00", offsetMinutes: -180, country: "BR" },
  { name: "Europe/Moscow", offset: "+03:00", offsetMinutes: 180, country: "RU" },
  { name: "Africa/Johannesburg", offset: "+02:00", offsetMinutes: 120, country: "ZA" },
  { name: "Asia/Seoul", offset: "+09:00", offsetMinutes: 540, country: "KR" },
];

export const COMPACT_COUNTRIES: CompactCountry[] = [
  {
    i: 356, i2: "IN", i3: "IND", num: "356", n: "India", nn: "भारत", cap: "New Delhi",
    cont: 2, reg: "Asia", subreg: "Southern Asia", c: 2, l: [1, 0], p: 91, ml: 10,
    tz: [0], e: "🇮🇳", post: "^[1-9][0-9]{5}$", d: 1, ws: 0
  },
  {
    i: 840, i2: "US", i3: "USA", num: "840", n: "United States", nn: "United States", cap: "Washington, D.C.",
    cont: 4, reg: "Americas", subreg: "Northern America", c: 0, l: [0], p: 1, ml: 10,
    tz: [1, 2, 3, 4], e: "🇺🇸", post: "^[0-9]{5}(-[0-9]{4})?$", d: 0, ws: 1
  },
  {
    i: 124, i2: "CA", i3: "CAN", num: "124", n: "Canada", nn: "Canada", cap: "Ottawa",
    cont: 4, reg: "Americas", subreg: "Northern America", c: 5, l: [0, 3], p: 1, ml: 10,
    tz: [5, 6], e: "🇨🇦", post: "^[A-Za-z][0-9][A-Za-z] [0-9][A-Za-z][0-9]$", d: 0, ws: 1
  },
  {
    i: 826, i2: "GB", i3: "GBR", num: "826", n: "United Kingdom", nn: "United Kingdom", cap: "London",
    cont: 3, reg: "Europe", subreg: "Northern Europe", c: 3, l: [0], p: 44, ml: 10,
    tz: [7], e: "🇬🇧", post: "^[A-Z]{1,2}[0-9][A-Z0-9]? [0-9][A-Z]{2}$", d: 1, ws: 0
  },
  {
    i: 392, i2: "JP", i3: "JPN", num: "392", n: "Japan", nn: "日本", cap: "Tokyo",
    cont: 2, reg: "Asia", subreg: "Eastern Asia", c: 4, l: [5], p: 81, ml: 10,
    tz: [12], e: "🇯🇵", post: "^[0-9]{3}-[0-9]{4}$", d: 1, ws: 1
  },
  {
    i: 276, i2: "DE", i3: "DEU", num: "276", n: "Germany", nn: "Deutschland", cap: "Berlin",
    cont: 3, reg: "Europe", subreg: "Western Europe", c: 1, l: [4], p: 49, ml: 10,
    tz: [9], e: "🇩🇪", post: "^[0-9]{5}$", d: 0, ws: 0
  },
  {
    i: 250, i2: "FR", i3: "FRA", num: "250", n: "France", nn: "France", cap: "Paris",
    cont: 3, reg: "Europe", subreg: "Western Europe", c: 1, l: [3], p: 33, ml: 9,
    tz: [8], e: "🇫🇷", post: "^[0-9]{5}$", d: 0, ws: 0
  },
  {
    i: 36, i2: "AU", i3: "AUS", num: "036", n: "Australia", nn: "Australia", cap: "Canberra",
    cont: 5, reg: "Oceania", subreg: "Australia and New Zealand", c: 6, l: [0], p: 61, ml: 9,
    tz: [16, 17], e: "🇦🇺", post: "^[0-9]{4}$", d: 1, ws: 0
  },
  {
    i: 76, i2: "BR", i3: "BRA", num: "076", n: "Brazil", nn: "Brasil", cap: "Brasília",
    cont: 6, reg: "Americas", subreg: "South America", c: 9, l: [7], p: 55, ml: 11,
    tz: [18], e: "🇧🇷", post: "^[0-9]{5}-[0-9]{3}$", d: 0, ws: 1
  },
  {
    i: 156, i2: "CN", i3: "CHN", num: "156", n: "China", nn: "中国", cap: "Beijing",
    cont: 2, reg: "Asia", subreg: "Eastern Asia", c: 7, l: [6], p: 86, ml: 11,
    tz: [13], e: "🇨🇳", post: "^[0-9]{6}$", d: 0, ws: 0
  },
  {
    i: 784, i2: "AE", i3: "ARE", num: "784", n: "United Arab Emirates", nn: "الإمارات العربية المتحدة", cap: "Abu Dhabi",
    cont: 2, reg: "Asia", subreg: "Western Asia", c: 11, l: [9, 0], p: 971, ml: 9,
    tz: [14], e: "🇦🇪", post: "", d: 0, ws: 0
  },
  {
    i: 702, i2: "SG", i3: "SGP", num: "702", n: "Singapore", nn: "Singapore", cap: "Singapore",
    cont: 2, reg: "Asia", subreg: "South-Eastern Asia", c: 12, l: [0, 6, 15], p: 65, ml: 8,
    tz: [15], e: "🇸🇬", post: "^[0-9]{6}$", d: 1, ws: 0
  },
  {
    i: 484, i2: "MX", i3: "MEX", num: "484", n: "Mexico", nn: "México", cap: "Mexico City",
    cont: 4, reg: "Americas", subreg: "Central America", c: 13, l: [2], p: 52, ml: 10,
    tz: [1, 2], e: "🇲🇽", post: "^[0-9]{5}$", d: 0, ws: 1
  },
  {
    i: 710, i2: "ZA", i3: "ZAF", num: "710", n: "South Africa", nn: "South Africa", cap: "Pretoria",
    cont: 0, reg: "Africa", subreg: "Southern Africa", c: 14, l: [0], p: 27, ml: 9,
    tz: [20], e: "🇿🇦", post: "^[0-9]{4}$", d: 1, ws: 1
  },
  {
    i: 410, i2: "KR", i3: "KOR", num: "410", n: "South Korea", nn: "대한민국", cap: "Seoul",
    cont: 2, reg: "Asia", subreg: "Eastern Asia", c: 15, l: [12], p: 82, ml: 10,
    tz: [21], e: "🇰🇷", post: "^[0-9]{5}$", d: 0, ws: 0
  },
  {
    i: 756, i2: "CH", i3: "CHE", num: "756", n: "Switzerland", nn: "Schweiz", cap: "Bern",
    cont: 3, reg: "Europe", subreg: "Western Europe", c: 8, l: [4, 3, 10], p: 41, ml: 9,
    tz: [9], e: "🇨🇭", post: "^[0-9]{4}$", d: 0, ws: 0
  },
  {
    i: 380, i2: "IT", i3: "ITA", num: "380", n: "Italy", nn: "Italia", cap: "Rome",
    cont: 3, reg: "Europe", subreg: "Southern Europe", c: 1, l: [10], p: 39, ml: 10,
    tz: [10], e: "🇮🇹", post: "^[0-9]{5}$", d: 0, ws: 0
  },
  {
    i: 724, i2: "ES", i3: "ESP", num: "724", n: "Spain", nn: "España", cap: "Madrid",
    cont: 3, reg: "Europe", subreg: "Southern Europe", c: 1, l: [2], p: 34, ml: 9,
    tz: [11], e: "🇪🇸", post: "^[0-9]{5}$", d: 0, ws: 0
  },
  {
    i: 528, i2: "NL", i3: "NLD", num: "528", n: "Netherlands", nn: "Nederland", cap: "Amsterdam",
    cont: 3, reg: "Europe", subreg: "Western Europe", c: 1, l: [11], p: 31, ml: 9,
    tz: [8], e: "🇳🇱", post: "^[0-9]{4} ?[A-Za-z]{2}$", d: 0, ws: 0
  },
  {
    i: 643, i2: "RU", i3: "RUS", num: "643", n: "Russia", nn: "Россия", cap: "Moscow",
    cont: 3, reg: "Europe", subreg: "Eastern Europe", c: 10, l: [8], p: 7, ml: 10,
    tz: [19], e: "🇷🇺", post: "^[0-9]{6}$", d: 0, ws: 0
  }
];

export const STATES_LIST: StateData[] = [
  // India
  { code: "DL", name: "Delhi", country: "IN", type: "Union Territory" },
  { code: "MH", name: "Maharashtra", country: "IN", type: "State" },
  { code: "KA", name: "Karnataka", country: "IN", type: "State" },
  { code: "TN", name: "Tamil Nadu", country: "IN", type: "State" },
  { code: "GJ", name: "Gujarat", country: "IN", type: "State" },
  { code: "UP", name: "Uttar Pradesh", country: "IN", type: "State" },
  { code: "WB", name: "West Bengal", country: "IN", type: "State" },
  // USA
  { code: "CA", name: "California", country: "US", type: "State" },
  { code: "NY", name: "New York", country: "US", type: "State" },
  { code: "TX", name: "Texas", country: "US", type: "State" },
  { code: "FL", name: "Florida", country: "US", type: "State" },
  { code: "IL", name: "Illinois", country: "US", type: "State" },
  { code: "WA", name: "Washington", country: "US", type: "State" },
  // Canada
  { code: "ON", name: "Ontario", country: "CA", type: "Province" },
  { code: "QC", name: "Quebec", country: "CA", type: "Province" },
  { code: "BC", name: "British Columbia", country: "CA", type: "Province" },
  // Australia
  { code: "NSW", name: "New South Wales", country: "AU", type: "State" },
  { code: "VIC", name: "Victoria", country: "AU", type: "State" },
  { code: "QLD", name: "Queensland", country: "AU", type: "State" },
  // Germany
  { code: "BY", name: "Bavaria", country: "DE", type: "State" },
  { code: "BE", name: "Berlin", country: "DE", type: "State" },
  { code: "NRW", name: "North Rhine-Westphalia", country: "DE", type: "State" },
];

export const CITIES_LIST: CityData[] = [
  { id: 1, name: "Delhi", country: "IN", state: "DL", lat: 28.6139, lng: 77.2090 },
  { id: 2, name: "Mumbai", country: "IN", state: "MH", lat: 19.0760, lng: 72.8777 },
  { id: 3, name: "Bengaluru", country: "IN", state: "KA", lat: 12.9716, lng: 77.5946 },
  { id: 4, name: "New York", country: "US", state: "NY", lat: 40.7128, lng: -74.0060 },
  { id: 5, name: "Los Angeles", country: "US", state: "CA", lat: 34.0522, lng: -118.2437 },
  { id: 6, name: "Chicago", country: "US", state: "IL", lat: 41.8781, lng: -87.6298 },
  { id: 7, name: "London", country: "GB", lat: 51.5074, lng: -0.1278 },
  { id: 8, name: "Tokyo", country: "JP", lat: 35.6762, lng: 139.6503 },
  { id: 9, name: "Toronto", country: "CA", state: "ON", lat: 43.6532, lng: -79.3832 },
  { id: 10, name: "Paris", country: "FR", lat: 48.8566, lng: 2.3522 },
  { id: 11, name: "Berlin", country: "DE", state: "BE", lat: 52.5200, lng: 13.4050 },
  { id: 12, name: "Sydney", country: "AU", state: "NSW", lat: -33.8688, lng: 151.2093 },
  { id: 13, name: "Dubai", country: "AE", lat: 25.2048, lng: 55.2708 },
  { id: 14, name: "Singapore", country: "SG", lat: 1.3521, lng: 103.8198 },
  { id: 15, name: "Beijing", country: "CN", lat: 39.9042, lng: 116.4074 },
  { id: 16, name: "Seoul", country: "KR", lat: 37.5665, lng: 126.9780 },
  { id: 17, name: "Rome", country: "IT", lat: 41.9028, lng: 12.4964 },
  { id: 18, name: "Madrid", country: "ES", lat: 40.4168, lng: -3.7038 },
  { id: 19, name: "Amsterdam", country: "NL", lat: 52.3676, lng: 4.9041 },
  { id: 20, name: "Moscow", country: "RU", lat: 55.7558, lng: 37.6173 },
];
