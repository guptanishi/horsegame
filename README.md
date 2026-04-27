# Horse Racing Game

Interactive horse racing game built with **Vue 3**, **TypeScript**, and **Pinia**.

## Overview

The app lets you:

- generate a roster of horses
- create a 6-round race program
- start, pause, and resume each round
- view live track progress and final results

The UI is split into focused feature components, while race orchestration stays in `GameView.vue`.

## Tech Stack

- Vue 3
- TypeScript
- Pinia
- Vite
- Vitest + Vue Test Utils
- Playwright

## Project Structure

```text
src/
  components/
    GameHeader/      top bar actions
    HorseList/       horse roster panel
    ProgramTable/    race program and results panels
    RaceTrack/       track, lanes, and horse animation
  composables/
    useRaceEngine.ts   finish-order calculations
    useRaceControl.ts  round lifecycle, pause/resume, results
  stores/
    horseStore.ts
    raceStore.ts
  views/
    GameView.vue
e2e/
  gameplay.spec.ts             gameplay flow E2E tests
  race-track.visual.spec.ts    chromium-only visual snapshot test
```

## Getting Started

### Prerequisites

- Node.js `^20.19.0 || >=22.12.0`
- npm

### Install

```sh
npm install
```

### Run locally

```sh
npm run dev
```

## Available Commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the Vite dev server |
| `npm run build` | Type-check and create a production build |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run oxlint and ESLint |
| `npm run test:unit` | Run Vitest unit tests |
| `npm run test:e2e` | Run Playwright end-to-end tests |
| `npm run format` | Format `src/` with Prettier |

## Testing

### Unit tests

Vitest coverage lives under `src/**/__tests__` and covers:

- extracted UI components
- Pinia stores
- race composables

Run:

```sh
npm run test:unit -- --run
```

### End-to-end tests

Playwright runs against the real UI.

- `e2e/gameplay.spec.ts` covers gameplay flows
- `e2e/race-track.visual.spec.ts` covers a Chromium-only visual snapshot of the running track

Install browsers the first time:

```sh
npx playwright install
```

Run all E2E tests:

```sh
npm run test:e2e
```

Run only Chromium:

```sh
npm run test:e2e -- --project=chromium
```

Run gameplay tests only:

```sh
npx playwright test e2e/gameplay.spec.ts
```

Run the visual snapshot only:

```sh
npx playwright test e2e/race-track.visual.spec.ts --project=chromium
```

## CI

GitHub Actions workflow: `.github/workflows/ci.yml`

It runs on pull requests and checks:

- lint
- unit tests
- production build
- Playwright gameplay E2E

## Notes

- Playwright E2E selectors use `data-testid` hooks for stable targeting.
- Visual snapshot baselines are Chromium-specific.
- `CLAUDE.md` documents the AI-assisted workflow context for the repository.
