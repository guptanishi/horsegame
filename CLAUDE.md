# CLAUDE.md — AI Development Context

## Project
Interactive horse racing game built with Vue 3, TypeScript, Pinia.

## Architecture Decisions
- Pinia over Vuex: better TypeScript support, simpler API
- Composables for reusable race logic
- Component-per-concern structure

## Key Commands
- `npm run dev` — start dev server
- `npm run test:unit` — run Vitest unit tests
- `npm run test:e2e` — run Playwright E2E
- `npm run build` — production build
- `npm run lint` — ESLint check

## AI Workflow Notes
- Iterative commits per feature
- Each component developed independently
- Tests written alongside implementation