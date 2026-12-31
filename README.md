# storefront-qa

A beginner-friendly, full-stack QA portfolio project testing **[Automation Exercise](https://automationexercise.com)** across manual QA documentation, API testing, end-to-end UI automation, accessibility scans, visual regression checks, and CI/CD.

> **Status:** Phase 0 — Project setup in progress.

## Tech Stack
- **Language:** TypeScript
- **Automation Framework:** Playwright (UI, API, Visual Regression) — Chromium
- **Contract / Schema Validation:** Zod
- **Accessibility Testing:** `@axe-core/playwright`
- **Reporting:** Playwright HTML Report (with traces, screenshots & videos on failure)
- **CI/CD:** GitHub Actions (API fast gate → UI + A11y + Visual)
- **Manual QA & Bug Tracking:** Markdown + CSV (`docs/`) + Jira Free

## Project Roadmap
- [x] **Phase 0:** Repository setup, TypeScript & Playwright configuration
- [ ] **Phase 1:** Test Plan, RTM, Test Cases (CSV), Exploratory Notes & Jira Bug Reports
- [ ] **Phase 2:** Automated API tests, Zod schema validation & CI Job 1
- [ ] **Phase 3:** End-to-end UI tests (plain → refactored to Page Object Model) & CI Job 2
- [ ] **Phase 4:** Accessibility (`axe-core`) baseline, Visual snapshots (Linux CI) & Final Summary

## Setup & Commands
```bash
npm install
npx playwright install chromium
cp .env.example .env
```

| Command | What it runs |
|---|---|
| `npm run typecheck` | Checks TypeScript types without running tests |
| `npm run test:api` | Runs API tests (`tests/api`) |
| `npm run test:ui` | Runs UI E2E tests (`tests/ui`) |
| `npm run test:a11y` | Runs accessibility scans |
| `npm run test:visual` | Runs visual snapshot comparisons |
| `npm run test:smoke` | Runs tests tagged `@smoke` |
| `npm run test:regression` | Runs tests tagged `@regression` |
| `npm run report` | Opens the latest Playwright HTML report |
