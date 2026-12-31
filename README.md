# storefront-qa

[![QA Pipeline](https://github.com/Soham117/storefront-qa/actions/workflows/qa-pipeline.yml/badge.svg)](https://github.com/Soham117/storefront-qa/actions/workflows/qa-pipeline.yml)

A beginner-friendly, full-stack QA portfolio project testing **[Automation Exercise](https://automationexercise.com)** across manual QA documentation, API contract testing, end-to-end UI automation, accessibility scans, visual regression checks, and CI/CD.

> **Status:** Complete core 4-pillar suite (29/31 automated verified; 2 visual checks ready for Ubuntu Linux baseline generation).

## Architecture

```text
                [ Push / Pull Request / Manual Dispatch ]
                                   │
                                   ▼
                 ┌───────────────────────────────────┐
                 │  GitHub Actions (.github/workflows)│
                 │  Job 1: API Tests (Fast Gate)     │
                 └─────────────────┬─────────────────┘
                     (runs only if Job 1 passes)
         ┌─────────────────────────┼─────────────────────────┐
         ▼                         ▼                         ▼
┌─────────────────┐      ┌──────────────────┐      ┌──────────────────┐
│ Job 2: UI E2E   │      │ Job 3: A11y      │      │ Job 4: Visual    │
│ (POM + Chromium)│      │ (@axe-core WCAG) │      │ (Ubuntu PNGs)    │
└────────┬────────┘      └────────┬─────────┘      └────────┬─────────┘
         └────────────────────────┼─────────────────────────┘
                                  ▼
                [ HTML Reports, Traces, Videos & Axe JSON ]
```

## Tech Stack
- **Language:** TypeScript (strict mode)
- **Test Framework:** Playwright (UI, API, Visual Regression) — Chromium
- **Schema / Contract Validation:** Zod v4
- **Accessibility Testing:** `@axe-core/playwright` (WCAG 2.1 A/AA)
- **Reporting:** Playwright HTML Report (traces on first retry, screenshots & videos on failure)
- **CI/CD:** GitHub Actions (4-job pipeline with fast API gate)
- **Manual QA & Bug Tracking:** Markdown + CSV (`docs/`) + Jira Cloud Free (`SFQ` space)

## Manual QA Documentation (`docs/`)
- [Test Plan](docs/01-test-plan.md) — scope, test pyramid, SUT quirks, entry/exit criteria, risks, Severity vs. Priority
- [Requirements Traceability Matrix (RTM)](docs/02-rtm.md) — maps `REQ-01..09` → `TC-01..31` → spec files & live status
- [Test Cases (CSV)](docs/03-test-cases.csv) — 31 structured test cases (importable into Excel / Google Sheets)
- [Exploratory Testing Charters](docs/04-exploratory-notes.md) — 4 time-boxed manual bug-hunting charters + keyboard checklist
- [Bug Reports & Jira Summary](docs/05-bug-reports.md) — Jira `SFQ` bug template + 3 verified WCAG findings
- [Test Summary Report](docs/06-test-summary.md) — verified execution metrics, root-cause stories & release recommendation

## Verified Highlights
- **Test Pyramid:** 15 API (`9.0s` local) · 10 UI E2E (`35.9s` local) · 4 Accessibility WCAG scans (`7.1s` local) · 2 Visual regression snapshots (`10 @smoke · 21 @regression`).
- **Real SUT Quirks Handled & Documented:**
  - `automationexercise.com` negative APIs return **HTTP `200 OK`** with error codes inside JSON `responseCode` (`400`/`404`/`405`) — tests assert both.
  - Display ads/consent overlays blocked via `context.route()` (`src/utils/network.ts`) for deterministic UI runs.
  - `TC-09` root-cause fix: `"Proceed To Checkout"` binds via jQuery on load (no `href`), fixed with explicit `waitForLoadState('load')`.
- **Clean Refactor History:** Both Phase 2 (API) and Phase 3 (UI) commit plain Playwright tests first, then refactor to `AccountClient` and Page Objects (`AuthPage`, `ProductsPage`, `CartCheckoutPage`, `ContactPage`) so before/after diffs are visible in PR history.
- **CI Fast-Gate Verified:** On PR #3, a transient API failure caused `needs: api-tests` to automatically skip UI E2E; the retry on `main` passed both jobs in `48s`.

## Project Roadmap
- [x] **Phase 0:** Repository setup, TypeScript & Playwright configuration
- [x] **Phase 1:** Test Plan, RTM, 31 Test Cases (CSV), Exploratory Notes & Jira Bug Template
- [x] **Phase 2:** Automated API tests (`TC-11..TC-25`), Zod schemas, `AccountClient` refactor & CI Job 1
- [x] **Phase 3:** End-to-end UI tests (`TC-01..TC-10`), `blockAdsAndConsent`, Page Objects & CI Job 2
- [x] **Phase 4:** Accessibility (`@axe-core/playwright`), Visual regression workflow (Ubuntu Linux), Test Summary & polished README

## Setup & Commands
```bash
npm install
npx playwright install chromium
cp .env.example .env
```

| Command | What it runs |
|---|---|
| `npm run typecheck` | Checks TypeScript types (`tsc --noEmit`) |
| `npm run test:api` | Runs 15 API tests (`tests/api`) |
| `npm run test:ui` | Runs 10 UI E2E tests (`tests/ui`) |
| `npm run test:a11y` | Runs 4 `axe-core` WCAG accessibility scans |
| `npm run test:visual` | Compares 2 visual snapshots against Ubuntu Linux baselines |
| `npm run test:smoke` | Runs tests tagged `@smoke` (10 critical checks) |
| `npm run test:regression` | Runs tests tagged `@regression` (21 broader checks) |
| `npm run report` | Opens the latest Playwright HTML report |

### Generating Ubuntu Linux Visual Baselines (`TC-30`, `TC-31`)
Because Windows and Linux render fonts slightly differently, baselines are generated on GitHub Actions (`ubuntu-latest`):
1. Go to **Actions → QA Pipeline → Run workflow**.
2. Check **`update_visual_baselines`** and run.
3. Download the **`ubuntu-visual-baselines`** artifact and commit the PNGs into `tests/quality/visual.spec.ts-snapshots/`.
