import { country } from "@worldkit/countries";
import {
  AsYouType,
  type CountryCode,
  type PhoneNumber,
  isSupportedCountry,
  parsePhoneNumberFromString,
} from "libphonenumber-js/max";

// Parsing, formatting and validation use Google's libphonenumber rules
// (through libphonenumber-js, "max" metadata: full number patterns per country).

/**
 * Get country calling code (e.g. "IN" -> 91, "US" -> 1).
 */
export function phoneCode(countryIso2: string): number | undefined {
  const c = country(countryIso2);
  return c ? c.phone : undefined;
}

/**
 * Length of a mobile number in the country, without the calling code (e.g. "IN" -> 10).
 * 0 for territories with no numbering plan of their own.
 */
export function mobileLength(countryIso2: string): number | undefined {
  const c = country(countryIso2);
  return c ? c.mobileLength : undefined;
}

/** A country code libphonenumber knows, or undefined. */
function supported(countryIso2?: string): CountryCode | undefined {
  const code = countryIso2?.trim().toUpperCase();
  return code && isSupportedCountry(code) ? code : undefined;
}

/**
 * Parses with an optional country for national input ("98765 43210" in "IN").
 * Without a country the number must be international ("+91…" or "0091…").
 */
function parse(input: string, countryIso2?: string): PhoneNumber | undefined {
  if (!input || typeof input !== "string") return undefined;
  if (countryIso2 && !country(countryIso2)) return undefined; // unknown country
  const hint = supported(countryIso2);
  const text = hint ? input : input.trim().replace(/^00/, "+");
  try {
    return parsePhoneNumberFromString(text, hint);
  } catch {
    return undefined;
  }
}

/**
 * True when the number is a real, dialable number (right length and a valid prefix).
 * With a country, the number must also belong to that country.
 * Without one, the number must be international.
 */
export function validatePhone(phone: string, countryIso2?: string): boolean {
  const parsed = parse(phone, countryIso2);
  if (!parsed?.isValid()) return false;
  return !countryIso2 || parsed.country === countryIso2.trim().toUpperCase();
}

/**
 * Formats a number in international form, e.g. "+919876543210" -> "+91 98765 43210",
 * "+14155550100" -> "+1 415 555 0100". Returns the input unchanged if it can't be read.
 */
export function formatPhone(phone: string, countryIso2?: string): string {
  if (!phone) return "";
  return parse(phone, countryIso2)?.formatInternational() ?? phone;
}

// Names used in the documentation at worldkit.in

export type PhoneType =
  | "mobile"
  | "fixed_line"
  | "fixed_line_or_mobile"
  | "toll_free"
  | "premium_rate"
  | "shared_cost"
  | "voip"
  | "personal_number"
  | "pager"
  | "uan"
  | "voicemail";

export interface ParsedPhone {
  /** True for a real, dialable number for its country. */
  valid: boolean;
  /** ISO2 of the country the number belongs to, e.g. "IN". "" if unknown. */
  countryCode: string;
  /** Calling code with its plus sign, e.g. "+91". */
  callingCode: string;
  /** National significant number, digits only, e.g. "9876543210". */
  national: string;
  /** E.164 form, e.g. "+919876543210". "" if the input can't be read. */
  e164: string;
  /** Kind of line, when the country's rules tell it apart. */
  type?: PhoneType;
  formatted: {
    /** "+91 98765 43210" */
    international: string;
    /** As dialled inside the country, e.g. "098765 43210" or "(415) 555-0100". */
    national: string;
    /** "tel:+919876543210", for links. */
    uri: string;
  };
}

const INVALID: ParsedPhone = {
  valid: false,
  countryCode: "",
  callingCode: "",
  national: "",
  e164: "",
  formatted: { international: "", national: "", uri: "" },
};

/**
 * Splits a phone number into country, calling code and national number.
 * International input ("+91…", "0091…") is read from its calling code;
 * national input needs the country, e.g. parsePhone("9876543210", "IN").
 */
export function parsePhone(input: string, countryIso2?: string): ParsedPhone {
  const parsed = parse(input, countryIso2);
  if (!parsed) return { ...INVALID, formatted: { ...INVALID.formatted } };
  const type = parsed.getType();
  return {
    valid: validatePhone(input, countryIso2),
    countryCode: parsed.country ?? "",
    callingCode: `+${parsed.countryCallingCode}`,
    national: parsed.nationalNumber,
    e164: parsed.number,
    type: type ? (type.toLowerCase() as PhoneType) : undefined,
    formatted: {
      international: parsed.formatInternational(),
      national: parsed.formatNational(),
      uri: parsed.getURI(),
    },
  };
}

/** True when the number is a real, dialable number for its country. */
export function isValidPhone(input: string, countryIso2?: string): boolean {
  return validatePhone(input, countryIso2);
}

/**
 * Formats a partly typed number for an input field as the user types,
 * e.g. formatAsYouType("4155550", "US") -> "(415) 555-0".
 */
export function formatAsYouType(input: string, countryIso2?: string): string {
  if (!input) return "";
  return new AsYouType(supported(countryIso2)).input(input);
}
