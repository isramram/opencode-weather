# Agent Instructions: 02-Weather

Interactive Weather CLI application built with Bun and TypeScript, designed to query Open-Meteo APIs and compile into a standalone binary.

## Developer Commands

- **Run in development**: `bun run index.ts`
- **Typecheck**: `bun run typecheck` (runs `bun check`)
- **Run tests**: `bun test`
- **Compile standalone binary**:
  - Windows: `bun build --compile ./index.ts --outfile weather.exe`
  - Unix / generic: `bun build --compile ./index.ts --outfile weather`

## Architecture & Codebase Structure

- **`index.ts`**: Main entrypoint and interactive CLI event loop (menu options, user input prompt, flow handling).
- **`src/api.ts`**: Open-Meteo API integrations (geocoding, current weather, and 7-day daily forecast). Uses native `fetch` and handles Windows TLS certificate fallbacks.
- **`src/storage.ts`**: Configuration persistence to `weather-config.json` (cities list, default city ID, temperature unit).
- **`src/ui.ts`**: Terminal UI rendering functions (menu display, single-city weather cards, all-cities overview table, 7-day forecast table, and WMO code descriptions).
- **`src/colors.ts`**: Native ANSI escape code styling utilities (zero external dependencies).
- **`src/types.ts`**: TypeScript definitions for data structures and API payloads.
- **`test/weather.test.ts`**: Unit test suite covering UI helpers, storage, color formatting, and API integration.

## UI & Styling Conventions

- **Language**: The interactive menu, prompts, and user-facing messages are in Spanish.
- **Color Palette (ANSI)**:
  - **Cyan**: Menu headers, borders (`═══`, `┌───`), and option indices.
  - **Yellow**: Temperature values (current, min, and max).
  - **Green**: Success messages and confirmations (`✅`).
  - **Red**: Error messages and invalid option warnings (`❌`).

## External APIs (Open-Meteo)

- **Geocoding**: `https://geocoding-api.open-meteo.com/v1/search?name={city}&count={count}&language=es&format=json`
- **Current Weather**: `https://api.open-meteo.com/v1/forecast?latitude={lat}&longitude={lon}&current=temperature_2m,weather_code&temperature_unit={unit}`
- **7-Day Forecast**: `https://api.open-meteo.com/v1/forecast?latitude={lat}&longitude={lon}&daily=weather_code,temperature_2m_max,temperature_2m_min&forecast_days=7&timezone=auto&temperature_unit={unit}`

## Runtime Standards

- Favor Bun built-in modules (`Bun.file`, `Bun.write`, native `fetch`) over adding heavy npm dependencies.
- Keep dependencies minimal and run `bun run typecheck` and `bun test` before committing any changes.
