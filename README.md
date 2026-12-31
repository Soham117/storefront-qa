# storefront-qa

[![QA Pipeline](https://github.com/Soham117/storefront-qa/actions/workflows/qa-pipeline.yml/badge.svg)](https://github.com/Soham117/storefront-qa/actions/workflows/qa-pipeline.yml)

A beginner-friendly, full-stack QA portfolio project testing **[Automation Exercise](https://automationexercise.com)** across manual QA documentation, API testing, end-to-end UI automation, accessibility scans, visual regression checks, and CI/CD.

> **Status:** Phase 3 — API suite (15/15) + UI E2E suite (10/10) refactored to Page Object Model with 2-stage CI pipeline (`api-tests` → `ui-tests`).

## Tech Stack
- **Language:** TypeScript
- **Automation Framework:** Playwright (UI, API, Visual Regression) — Chromium
- **Contract / Schema Validation:** Zod
- **Accessibility Testing:** `@axe-core/playwright`
- **Reporting:** Playwright HTML Report (with traces, screenshots & videos on failure)
- **CI/CD:** GitHub Actions (API fast gate → UI + A11y + Visual)
- **Manual QA & Bug Tracking:** Markdown + CSV (`docs/`) + Jira Cloud Free (`SFQ` space)

## Manual QA Documentation (`docs/`)
- [Test Plan](docs/01-test-plan.md) — scope, test pyramid, SUT quirks, entry/exit criteria, risks
- [Requirements Traceability Matrix (RTM)](docs/02-rtm.md) — maps `REQ-01..09` → `TC-01..31` → spec files
- [Test Cases (CSV)](docs/03-test-cases.csv) — 31 structured test cases (importable into Excel / Sheets)
- [Exploratory Testing Charters](docs/04-exploratory-notes.md) — guided manual bug-hunting + keyboard checklist
- [Bug Reports & Jira Summary](docs/05-bug-reports.md) — Jira `SFQ` bug template & defect summary table

## Project Roadmap
- [x] **Phase 0:** Repository setup, TypeScript & Playwright configuration
- [x] **Phase 1:** Test Plan, RTM, 31 Test Cases (CSV), Exploratory Notes & Jira Bug Template
- [x] **Phase 2:** Automated API tests (`TC-11..TC-25`), Zod schema validation, `AccountClient` refactor & CI Job 1
- [x] **Phase 3:** End-to-end UI tests (`TC-01..TC-10`), `blockAdsAndConsent` helper, Page Object Model refactor & CI Job 2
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
