import { world } from "@worldkit/core";

const args = process.argv.slice(2);
const command = args[0] ? args[0].toLowerCase() : "help";

function printHelp() {
  console.log(`
@worldkit CLI - Modern Global Data Toolkit

Usage:
  world <command> [options]

Commands:
  countries               List all countries
  currencies              List all currencies
  info <iso2|iso3|name>   Get country details
  search <query>          Search across countries, currencies, and cities
  validate-phone <phone> [countryIso2]  Validate a phone number
  help                    Show this help message
`);
}

function run() {
  switch (command) {
    case "countries": {
      const list = world.countries();
      console.log("\nISO2 | Flag | Country Name | Currency | Phone");
      console.log("-".repeat(50));
      for (const c of list) {
        console.log(
          `${c.iso2}   | ${c.emoji}   | ${c.name.padEnd(20)} | ${c.currency}    | +${c.phone}`,
        );
      }
      break;
    }
    case "currencies": {
      const list = world.currencies();
      console.log("\nCode | Symbol | Currency Name");
      console.log("-".repeat(40));
      for (const c of list) {
        console.log(`${c.code.padEnd(4)} | ${c.symbol.padEnd(6)} | ${c.name}`);
      }
      break;
    }
    case "info": {
      const query = args[1];
      if (!query) {
        console.error(
          "Error: Please provide a country code or name. Example: world info US",
        );
        process.exit(1);
      }
      const c = world.country(query);
      if (!c) {
        console.log(`No country found matching "${query}".`);
      } else {
        console.log("\nCountry Details:");
        console.log(`Name:        ${c.name} (${c.nativeName})`);
        console.log(`ISO2 / ISO3: ${c.iso2} / ${c.iso3}`);
        console.log(`Capital:     ${c.capital}`);
        console.log(
          `Continent:   ${c.continent} (${c.region} / ${c.subregion})`,
        );
        console.log(
          `Currency:    ${c.currency} (${c.currencySymbol} ${c.currencyName})`,
        );
        console.log(`Phone Code:  +${c.phone}`);
        console.log(`Timezones:   ${c.timezones.join(", ")}`);
        console.log(`Emoji Flag:  ${c.emoji}`);
      }
      break;
    }
    case "search": {
      const query = args.slice(1).join(" ");
      if (!query) {
        console.error(
          "Error: Please provide a search query. Example: world search india",
        );
        process.exit(1);
      }
      const results = world.search(query);
      console.log(`\nSearch results for "${query}" (${results.length} found):`);
      console.log("-".repeat(50));
      for (const r of results) {
        console.log(
          `[${r.type.toUpperCase()}] ${r.name} (${r.code || r.id}) - Score: ${r.score}`,
        );
      }
      break;
    }
    case "validate-phone": {
      const phoneNum = args[1];
      const countryIso = args[2];
      if (!phoneNum) {
        console.error(
          "Error: Please provide a phone number. Example: world validate-phone +919876543210 IN",
        );
        process.exit(1);
      }
      const isValid = world.validatePhone(phoneNum, countryIso);
      const formatted = world.formatPhone(phoneNum, countryIso);
      const parsed = world.parsePhone(phoneNum, countryIso);
      console.log(`Phone Number: ${phoneNum}`);
      console.log(`Valid:        ${isValid ? "YES (✓)" : "NO (✗)"}`);
      console.log(`Formatted:    ${formatted}`);
      if (parsed.countryCode)
        console.log(`Country:      ${parsed.countryCode}`);
      if (parsed.type)
        console.log(`Type:         ${parsed.type.replace(/_/g, " ")}`);
      break;
    }
    case "help":
    default:
      printHelp();
      break;
  }
}

run();
