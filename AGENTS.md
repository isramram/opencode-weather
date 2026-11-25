# Agent Instructions: 02-Weather

Interactive Weather CLI application built with Bun and TypeScript, designed to query Open-Meteo APIs and compile into a standalone binary.

## Developer Commands

- **Run in development**: `bun run index.ts`
- **Typecheck**: `bun run typecheck` (runs `bun check`)
- **Run tests**: `bun test`
- **Compile standalone binary**:
  - Windows: `bun build --compile ./index.ts --outfile weather.exe`
  - Unix / generic: `bun build --compile ./index.ts --outfile weather`

## Architecture & Conventions

- **Entrypoint**: `index.ts` is the application entrypoint.
- **Language & UI**: The interactive menu, prompts, and user-facing messages are in Spanish (refer to `README.md` for menu structure and options).
- **External APIs (Open-Meteo)**:
  - Geocoding: `https://geocoding-api.open-meteo.com/v1/search?name={city}&count=1&language=es&format=json`
  - Weather Forecast: `https://api.open-meteo.com/v1/forecast?latitude={lat}&longitude={lon}&current=temperature_2m`
  - Use Bun's native `fetch` (no external HTTP clients needed).
- **Runtime Standards**:
  - Favor Bun built-in modules (`Bun.argv`, `bun:sqlite` or filesystem if persistence is required, native `fetch`) over adding heavy npm dependencies.
  - Run `bun run typecheck` to verify changes.
