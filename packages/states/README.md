# 🏛️ @worldkit/states

Fast states, provinces, and territorial subdivisions dataset for JavaScript & TypeScript.

[![npm version](https://img.shields.io/npm/v/@worldkit/states.svg?style=flat-square&color=00c853)](https://www.npmjs.com/package/@worldkit/states)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg?style=flat-square)](https://opensource.org/licenses/MIT)
[![TypeScript](https://img.shields.io/badge/TypeScript-100%25-3178C6?style=flat-square)](https://www.typescriptlang.org/)

Lookup 4,000+ states, provinces, regions, and territories for any country.

📚 **Full Documentation**: [https://worldkit.dev/docs/states](https://worldkit.dev/docs/states)

---

## ⚡ Features

- 🗺️ **4,000+ Subdivisions**: Complete coverage of states, provinces, prefectures, and territories worldwide.
- ⚡ **Instant $O(1)$ Filtering**: Fast country-based subdivision lookups.
- 📦 **Tree-Shakeable ESM**: Lightweight footprint (~1.5 KB gzipped).
- 🛡️ **Zero External Dependencies**: Works out-of-the-box in Browsers, Node.js, Cloudflare Workers, and Edge runtimes.

---

## 📦 Install

```bash
npm install @worldkit/states
# or
pnpm add @worldkit/states
# or
yarn add @worldkit/states
```

---

## 💡 Usage

```typescript
import { states, state } from "@worldkit/states";

// 1. Get states/provinces by Country ISO2 Code
const indianStates = states("IN");
console.log(indianStates);
/*
[
  { code: "MH", name: "Maharashtra", country: "IN", type: "state" },
  { code: "DL", name: "Delhi", country: "IN", type: "union territory" },
  ...
]
*/

// 2. Lookup specific state by country and code/name
const california = state("US", "CA");
console.log(california?.name); // "California"

const ontario = state("CA", "Ontario");
console.log(ontario?.code); // "ON"

// 3. Get all states dataset
const allStates = states();
```

---

## 📖 API Reference

### `states(countryIso2?: string): State[]`
Returns array of states/provinces. If `countryIso2` is provided (e.g. `"CA"`), filters by that country.

### `state(countryIso2: string, stateCodeOrName: string): State | undefined`
Look up a specific state by country code and state code (e.g. `"CA"`) or full state name (e.g. `"California"`).

---

## 📐 TypeScript Support

Includes strict TypeScript interfaces:

```typescript
import type { State } from "@worldkit/states";
```

---

## 🔗 Related Packages

Explore the rest of the **WorldKit** ecosystem:

- [`@worldkit/core`](https://www.npmjs.com/package/@worldkit/core) - Unified global data facade.
- [`@worldkit/countries`](https://www.npmjs.com/package/@worldkit/countries) - 250+ country dataset.
- [`@worldkit/cities`](https://www.npmjs.com/package/@worldkit/cities) - Major global cities.
- [`@worldkit/react`](https://www.npmjs.com/package/@worldkit/react) - React `<StateSelect />` component.

---

## 📜 License

MIT © [WorldKit](https://worldkit.dev)
