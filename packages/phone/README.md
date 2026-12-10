# 📞 @worldkit/phone

Fast international phone code lookup, E.164 validation, and formatting library for JavaScript & TypeScript.

[![npm version](https://img.shields.io/npm/v/@worldkit/phone.svg?style=flat-square&color=00c853)](https://www.npmjs.com/package/@worldkit/phone)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg?style=flat-square)](https://opensource.org/licenses/MIT)
[![TypeScript](https://img.shields.io/badge/TypeScript-100%25-3178C6?style=flat-square)](https://www.typescriptlang.org/)

Lookup country dial codes, expected mobile lengths, validate E.164 phone numbers, and format numbers cleanly.

📚 **Full Documentation**: [https://worldkit.in/docs/phone](https://worldkit.in/docs/phone)

---

## ⚡ Features

- ☎️ **International Calling Codes**: Get dial codes for 250+ countries (e.g. `"IN"` -> `91`, `"US"` -> `1`).
- 🛡️ **Real validation**: Checks each country's number patterns from Google's libphonenumber, not just the length.
- 🎨 **Country formatting**: Formats numbers the way each country writes them, internationally and nationally.
- 🔎 **Parsing**: Country, calling code, E.164 form and line type (mobile, landline, toll-free…) from any input.
- 📦 **Size**: uses [libphonenumber-js](https://www.npmjs.com/package/libphonenumber-js) with full metadata, about 56 KB gzipped.

---

## 📦 Install

```bash
npm install @worldkit/phone
# or
pnpm add @worldkit/phone
# or
yarn add @worldkit/phone
```

---

## 💡 Usage

```typescript
import {
  phoneCode,
  mobileLength,
  validatePhone,
  formatPhone,
  parsePhone,
  formatAsYouType
} from "@worldkit/phone";

// 1. Get Country Phone Dial Code
console.log(phoneCode("IN")); // 91
console.log(phoneCode("US")); // 1
console.log(phoneCode("JP")); // 81

// 2. Get Expected Mobile Length
console.log(mobileLength("IN")); // 10
console.log(mobileLength("JP")); // 10

// 3. Validate International Phone Numbers
console.log(validatePhone("+919876543210", "IN")); // true
console.log(validatePhone("+14155552671", "US"));  // true
console.log(validatePhone("12345", "IN"));         // false

// 4. Format Phone Numbers
console.log(formatPhone("9876543210", "IN"));  // "+91 98765 43210"
console.log(formatPhone("+819012345678", "JP")); // "+81 90 1234 5678"

// 5. Parse a Number
parsePhone("9876543210", "IN");
// { valid: true, countryCode: "IN", callingCode: "+91", national: "9876543210",
//   e164: "+919876543210", type: "mobile",
//   formatted: { international: "+91 98765 43210", national: "098765 43210", uri: "tel:+919876543210" } }

// 6. Format While the User Types
console.log(formatAsYouType("4155552", "US")); // "(415) 555-2"
```

---

## 📖 API Reference

### `phoneCode(countryIso2: string): number | undefined`
Returns the international calling code (e.g. `91` for `"IN"`).

### `mobileLength(countryIso2: string): number | undefined`
Returns the expected number of mobile digits for that country.

### `validatePhone(phone: string, countryIso2?: string): boolean`
True when the number is a real, dialable number. With a country, it must belong to that country; without one, it must be international (`+…` or `00…`). `isValidPhone` is the same function.

### `formatPhone(phone: string, countryIso2?: string): string`
Formats a number in international form (`"+1 415 555 0100"`). Returns the input unchanged if it can't be read.

### `parsePhone(input: string, countryIso2?: string): ParsedPhone`
Splits a number into country, calling code, national number, E.164 form, line type and formatted versions.

### `formatAsYouType(input: string, countryIso2?: string): string`
Formats a partly typed number for an input field.

---

## 📐 TypeScript Support

Written in 100% strict TypeScript with built-in export signatures.

---

## 🔗 Related Packages

Explore the rest of the **WorldKit** ecosystem:

- [`@worldkit/core`](https://www.npmjs.com/package/@worldkit/core) - Unified global data toolkit.
- [`@worldkit/countries`](https://www.npmjs.com/package/@worldkit/countries) - 250+ country dataset.
- [`@worldkit/validators`](https://www.npmjs.com/package/@worldkit/validators) - Phone, EU VAT & Postal code validators.
- [`@worldkit/formatters`](https://www.npmjs.com/package/@worldkit/formatters) - Phone, Address & Currency formatters.

---

## 📜 License

MIT © [WorldKit](https://worldkit.in)
