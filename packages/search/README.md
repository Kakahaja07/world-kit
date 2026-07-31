# 🔍 @worldkit/search

Ultra-fast (<3ms) multi-entity search engine for countries, currencies, cities, and languages.

[![npm version](https://img.shields.io/npm/v/@worldkit/search.svg?style=flat-square&color=00c853)](https://www.npmjs.com/package/@worldkit/search)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg?style=flat-square)](https://opensource.org/licenses/MIT)
[![TypeScript](https://img.shields.io/badge/TypeScript-100%25-3178C6?style=flat-square)](https://www.typescriptlang.org/)

Perform instant fuzzy multi-entity queries across all WorldKit datasets in under 3ms execution time.

📚 **Full Documentation**: [https://worldkit.dev/docs/search](https://worldkit.dev/docs/search)

---

## ⚡ Features

- 🚀 **Sub-3ms Speed**: In-memory relevance ranking algorithm delivers instant results for autocomplete search inputs.
- 🌐 **Multi-Entity Search**: Searches across countries, currencies, cities, and languages in a single function call.
- 🎯 **Relevance Scoring**: Ranks exact matches, prefix matches, and fuzzy matches automatically.
- 📦 **Micro Footprint**: ~1.9 KB gzipped with zero external dependencies.

---

## 📦 Install

```bash
npm install @worldkit/search
# or
pnpm add @worldkit/search
# or
yarn add @worldkit/search
```

---

## 💡 Usage

```typescript
import { search } from "@worldkit/search";

// 1. Search across all entities
const results = search("Tokyo");
console.log(results);
/*
[
  {
    type: "city",
    id: 1,
    name: "Tokyo",
    code: "JP",
    score: 90,
    item: { name: "Tokyo", country: "JP", lat: 35.6762, lng: 139.6503 }
  }
]
*/

// 2. Filter search by specific entity types
const countryResults = search("Japan", {
  types: ["country", "currency"],
  limit: 5
});
```

---

## 📖 API Reference

### `search(query: string, options?: SearchOptions): SearchResult[]`
Performs ranked fuzzy multi-entity search across global datasets.

Options:
- `limit?: number`: Maximum number of results to return (default: `20`).
- `types?: Array<"country" | "currency" | "city" | "language">`: Restrict search target entities.

---

## 📐 TypeScript Support

Includes strict TypeScript definitions:

```typescript
import type { SearchResult, SearchOptions } from "@worldkit/search";
```

---

## 🔗 Related Packages

Explore the rest of the **WorldKit** ecosystem:

- [`@worldkit/core`](https://www.npmjs.com/package/@worldkit/core) - Unified global data facade.
- [`@worldkit/cli`](https://www.npmjs.com/package/@worldkit/cli) - Terminal search CLI tool.
- [`@worldkit/react`](https://www.npmjs.com/package/@worldkit/react) - React UI search & select components.

---

## 📜 License

MIT © [WorldKit](https://worldkit.dev)
