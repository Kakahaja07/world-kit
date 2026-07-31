# 🏁 @worldkit/flags

Fast Unicode flag emoji generator and SVG flag helper for JavaScript & TypeScript.

[![npm version](https://img.shields.io/npm/v/@worldkit/flags.svg?style=flat-square&color=00c853)](https://www.npmjs.com/package/@worldkit/flags)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg?style=flat-square)](https://opensource.org/licenses/MIT)
[![TypeScript](https://img.shields.io/badge/TypeScript-100%25-3178C6?style=flat-square)](https://www.typescriptlang.org/)

Generate Unicode country flag emojis and clean vector SVG flag URLs for any country ISO2 code.

📚 **Full Documentation**: [https://worldkit.dev/docs/flags](https://worldkit.dev/docs/flags)

---

## ⚡ Features

- 🎌 **Unicode Flag Emoji**: Algorithmic flag code point conversion (e.g. `"JP"` -> `"🇯🇵"`).
- 🖼️ **SVG Flag Helpers**: High-res vector SVG CDN URLs for custom image rendering.
- 🚀 **Zero Latency**: Zero dependencies and zero asset bundle bloat (~0.8 KB gzipped).

---

## 📦 Install

```bash
npm install @worldkit/flags
# or
pnpm add @worldkit/flags
# or
yarn add @worldkit/flags
```

---

## 💡 Usage

```typescript
import { flagEmoji, flagSvg } from "@worldkit/flags";

// 1. Generate Unicode Flag Emoji from Country ISO2
console.log(flagEmoji("JP")); // "🇯🇵"
console.log(flagEmoji("US")); // "🇺🇸"
console.log(flagEmoji("IN")); // "🇮🇳"
console.log(flagEmoji("DE")); // "🇩🇪"

// 2. Get Vector SVG Flag CDN URL
console.log(flagSvg("jp")); // "https://flagcdn.com/jp.svg"
console.log(flagSvg("us")); // "https://flagcdn.com/us.svg"
```

---

## 📖 API Reference

### `flagEmoji(countryIso2: string): string`
Generates a 2-character Unicode regional indicator flag emoji string for valid ISO2 codes.

### `flagSvg(countryIso2: string): string`
Returns an optimized vector SVG CDN URL for the specified country ISO2 code.

---

## 📐 TypeScript Support

Includes strict TypeScript declarations out of the box.

---

## 🔗 Related Packages

Explore the rest of the **WorldKit** ecosystem:

- [`@worldkit/core`](https://www.npmjs.com/package/@worldkit/core) - Unified global data facade.
- [`@worldkit/countries`](https://www.npmjs.com/package/@worldkit/countries) - 250+ country dataset.
- [`@worldkit/react`](https://www.npmjs.com/package/@worldkit/react) - React `<CountrySelect showFlag={true} />` component.

---

## 📜 License

MIT © [WorldKit](https://worldkit.dev)
