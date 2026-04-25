# CLAUDE.md — AI Development Context

## Project
Interactive horse racing game built with Vue 3, TypeScript, Pinia.

## Architecture Decisions
- Pinia over Vuex: better TypeScript support, simpler API
- Composables for reusable race logic
- Component-per-concern structure

## Current Structure
- `src/views/GameView.vue` keeps page orchestration only
- `src/components/GameHeader` contains the top bar controls
- `src/components/HorseList` contains the horse roster panel
- `src/components/RaceTrack` contains the track, lane, and race animation UI
- `src/components/ProgramTable` contains the program/results side panels
- `src/composables/useRaceEngine.ts` handles finish-order calculations
- `src/composables/useRaceControl.ts` handles round lifecycle, pause/resume, and result recording

## Key Commands
- `npm run dev` — start dev server
- `npm run test:unit` — run Vitest unit tests
- `npm run test:e2e` — run Playwright E2E
- `npm run build` — production build
- `npm run lint` — ESLint check

## Testing
- Vitest unit tests live under `src/**/__tests__`
- Playwright gameplay E2E lives in `e2e/gameplay.spec.ts`
- Chromium-only visual regression coverage lives in `e2e/race-track.visual.spec.ts`
- Playwright locators use `data-testid` hooks for stable UI targeting

## CI
- `.github/workflows/ci.yml` runs lint, unit tests, build, and gameplay E2E on pull requests

## AI Workflow Notes
- Iterative commits per feature
- Each component developed independently
- Tests written alongside implementation
