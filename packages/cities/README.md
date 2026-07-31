# 🏙️ @worldkit/cities

Fast, lightweight global cities dataset for JavaScript & TypeScript.

[![npm version](https://img.shields.io/npm/v/@worldkit/cities.svg?style=flat-square&color=00c853)](https://www.npmjs.com/package/@worldkit/cities)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg?style=flat-square)](https://opensource.org/licenses/MIT)
[![TypeScript](https://img.shields.io/badge/TypeScript-100%25-3178C6?style=flat-square)](https://www.typescriptlang.org/)

Lookup major world cities by country code, city name, and geographical coordinates (`lat`/`lng`).

📚 **Full Documentation**: [https://worldkit.dev/docs/cities](https://worldkit.dev/docs/cities)

---

## ⚡ Features

- 🌆 **Major Global Cities**: Filter world cities by country ISO2 code or search by city name.
- 📍 **Geographical Coordinates**: Latitude and longitude values for mapping applications.
- 🚀 **Zero Latency**: Pure JavaScript ESM module with instant lookups.
- 📦 **Lazy Loading Support**: Built-in `loadCities()` async function for code-splitting bundle optimization.

---

## 📦 Install

```bash
npm install @worldkit/cities
# or
pnpm add @worldkit/cities
# or
yarn add @worldkit/cities
```

---

## 💡 Usage

```typescript
import { cities, city, loadCities } from "@worldkit/cities";

// 1. Get cities for a specific country by ISO2 code
const usCities = cities("US");
console.log(usCities[0]);
/*
{
  id: 101,
  name: "New York",
  country: "US",
  state: "NY",
  lat: 40.7128,
  lng: -74.0060
}
*/

// 2. Lookup a city by name (case-insensitive)
const tokyo = city("Tokyo");
console.log(tokyo?.lat, tokyo?.lng); // 35.6762, 139.6503

// 3. Get all cities across all countries
const allCities = cities();

// 4. Async lazy loading for high-performance code splitting
const data = await loadCities();
```

---

## 📖 API Reference

### `cities(countryIso2?: string): City[]`
Returns an array of major cities. If `countryIso2` is provided (e.g. `"US"`), filters cities by country.

### `city(name: string): City | undefined`
Look up city information by name (case-insensitive).

### `loadCities(): Promise<City[]>`
Async helper function for dynamic imports and code splitting.

---

## 📐 TypeScript Support

Includes 100% strict TypeScript definitions:

```typescript
import type { City } from "@worldkit/cities";
```

---

## 🔗 Related Packages

Explore the rest of the **WorldKit** ecosystem:

- [`@worldkit/core`](https://www.npmjs.com/package/@worldkit/core) - Unified global data facade.
- [`@worldkit/countries`](https://www.npmjs.com/package/@worldkit/countries) - 250+ country dataset.
- [`@worldkit/states`](https://www.npmjs.com/package/@worldkit/states) - 4,000+ states and provinces.
- [`@worldkit/search`](https://www.npmjs.com/package/@worldkit/search) - Fast fuzzy search across cities.
- [`@worldkit/react`](https://www.npmjs.com/package/@worldkit/react) - React `<CitySelect />` component.

---

## 📜 License

MIT © [WorldKit](https://worldkit.dev)
