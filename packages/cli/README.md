# 💻 @worldkit/cli

Command line toolkit for instant global data searches and lookups right from your terminal.

[![npm version](https://img.shields.io/npm/v/@worldkit/cli.svg?style=flat-square&color=00c853)](https://www.npmjs.com/package/@worldkit/cli)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg?style=flat-square)](https://opensource.org/licenses/MIT)
[![TypeScript](https://img.shields.io/badge/TypeScript-100%25-3178C6?style=flat-square)](https://www.typescriptlang.org/)

Search countries, currencies, cities, and validate phone numbers directly in your terminal.

📚 **Full Documentation**: [https://worldkit.dev/docs/cli](https://worldkit.dev/docs/cli)

---

## ⚡ Features

- ⚡ **Zero Installation Required**: Run instantly via `npx @worldkit/cli`.
- 🔍 **Instant Terminal Search**: Search across countries, currencies, cities, and languages.
- 📱 **Phone Validation Utility**: Quick terminal command to validate and format E.164 phone numbers.
- 📊 **Formatted Table Output**: Clean, colored terminal outputs.

---

## 🚀 Quickstart

Run commands without installing:

```bash
# 1. Search global entities
npx @worldkit/cli search Japan

# 2. Inspect country details by ISO2 code
npx @worldkit/cli info JP

# 3. List all ISO currencies
npx @worldkit/cli currencies

# 4. Validate phone number
npx @worldkit/cli validate-phone +919876543210 IN
```

---

## 📦 Global Installation (Optional)

Install globally to use `worldkit` command directly:

```bash
npm install -g @worldkit/cli

# Now run commands directly:
worldkit search "Tokyo"
worldkit info DE
```

---

## 📖 Commands Reference

| Command | Arguments | Description |
| :--- | :--- | :--- |
| `search` | `<query>` | Multi-entity fuzzy search (<3ms) |
| `info` | `<code>` | Inspect country metadata by ISO2/ISO3 |
| `currencies` | | List all supported ISO 4217 currencies |
| `validate-phone` | `<phone> [country]` | Validate E.164 phone digits |

---

## 🔗 Related Packages

Explore the rest of the **WorldKit** ecosystem:

- [`@worldkit/core`](https://www.npmjs.com/package/@worldkit/core) - Main JavaScript/TypeScript API facade.
- [`@worldkit/search`](https://www.npmjs.com/package/@worldkit/search) - Search engine module.
- [`@worldkit/countries`](https://www.npmjs.com/package/@worldkit/countries) - Country dataset.

---

## 📜 License

MIT © [WorldKit](https://worldkit.dev)
