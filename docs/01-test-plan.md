# Test Plan — storefront-qa

> **System Under Test (SUT):** [Automation Exercise](https://automationexercise.com)  
> **Document Version:** 1.0  
> **Last Updated:** 2026-12-31  
> **Author:** Soham Adsare

---

## 1. Objective
Verify the core functional, API contract, negative/boundary, accessibility, and visual quality of the **Automation Exercise** e-commerce platform using a structured manual + automated QA workflow integrated with CI/CD.

---

## 2. Scope

### In Scope
- **Account & Auth (UI):** Registration with unique email, duplicate email rejection, valid login/logout, invalid password rejection, empty-field validation.
- **Catalog & Search (UI):** Product search (valid term and no-match term).
- **Cart & Checkout (UI):** Adding products to cart, verifying item/price/quantity, completing checkout as a logged-in user, account cleanup.
- **Contact Us (UI):** Submitting a valid inquiry and handling the confirmation dialog.
- **REST API:** `productsList`, `brandsList`, `searchProduct`, `verifyLogin`, `createAccount`, `getUserDetailByEmail`, `updateAccount`, `deleteAccount` (CRUD, negative methods, missing params, and Zod schema validation).
- **Non-Functional Quality:** Automated `axe-core` WCAG scans on 4 key pages + visual baseline snapshots on 2 key pages (masked for dynamic content).
- **Exploratory Testing:** Manual bug hunting across cart boundaries, forms, navigation, and keyboard accessibility.

### Out of Scope
- Real payment gateway processing (only demo/mock checkout fields exist).
- Performance / load / stress testing.
- Newsletter email delivery verification.
- Product review extras and cross-browser testing on Firefox/WebKit *(future expansion)*.

---

## 3. Test Approach & Pyramid
Tests follow the **test pyramid** — more fast API checks at the base, fewer slower UI checks above, plus automated quality layers:

| Layer | Planned Count | Tooling | Purpose |
|---|---:|---|---|
| **API** | 15 (`TC-11`–`TC-25`) | Playwright `APIRequestContext` + Zod | Fast feedback on backend contracts, auth, CRUD, negative status codes |
| **UI E2E** | 10 (`TC-01`–`TC-10`) | Playwright (Chromium) | Verify real end-to-end user journeys & form validations |
| **Accessibility** | 4 (`TC-26`–`TC-29`) | `@axe-core/playwright` | Catch WCAG issues and prevent new critical regressions |
| **Visual** | 2 (`TC-30`–`TC-31`) | Playwright `toHaveScreenshot()` | Detect unexpected layout/CSS regressions on Linux CI |
| **Exploratory** | Time-boxed charters | Manual + Browser DevTools | Find unexpected bugs automation misses |

### Tagging Strategy
- **`@smoke`:** Fast, critical happy-path checks (`TC-01`, `TC-03`, `TC-06`, `TC-08`, `TC-11`, `TC-13`, `TC-15`, `TC-18`, `TC-20`, `TC-25`).
- **`@regression`:** Broader negative, boundary, update, Contact Us, accessibility, and visual checks.

---

## 4. Known SUT Quirks & Test Strategy Decisions
Automation Exercise is a shared public practice app. Documenting these quirks upfront prevents false alarms:

1. **Display ads & consent popups:** Third-party ad/CMP scripts can obscure buttons or shift page layout. Automated UI tests abort known ad/consent domains via `context.route()` strictly to keep test execution deterministic (never to hide real application bugs).
2. **HTTP `200 OK` with JSON `responseCode`:** Several negative API endpoints return HTTP status `200` while placing the actual error code inside the JSON body (e.g., `"responseCode": 405`). API tests explicitly assert **both** HTTP status and JSON `responseCode`.
3. **Form-encoded API payloads:** `POST`/`PUT`/`DELETE` endpoints expect `application/x-www-form-urlencoded` (or multipart form) bodies while returning JSON.
4. **Shared mutable database:** Account tests generate a unique email per run and delete test accounts during teardown so parallel runs do not collide.
5. **External accessibility bugs:** We do not control the SUT's source code. `axe-core` attaches full violation reports and logs real issues in Jira; CI fails only on unexpected *new* critical regressions via an allowlist/baseline.

---

## 5. Test Environment & Tooling
- **OS / Browser:** Windows 11 (local dev) & Ubuntu Linux (GitHub Actions CI); Chromium only.
- **Framework:** TypeScript + Playwright + Zod + `@axe-core/playwright`.
- **Retries & Debugging:** Local `retries: 0`; CI `retries: 2`, `trace: 'on-first-retry'`, screenshot & video on failure.
- **Bug Tracking:** Jira Cloud Free (`SFQ` project) + summary mirror in [05-bug-reports.md](./05-bug-reports.md).
- **Traceability:** `REQ-XX` → `TC-XX` → automated spec test title.

---

## 6. Entry & Exit Criteria

### Entry Criteria
- Target app (`https://automationexercise.com`) is reachable.
- Test environment is installed (`npm install`, Chromium installed, `npm run typecheck` passes).
- Test cases and traceability matrix are reviewed and ready.

### Exit Criteria
- 100% of planned test cases (`TC-01`–`TC-31`) have an executed status (`Pass`, `Fail`, or `Blocked` with reason).
- All confirmed defects are logged in Jira (`SFQ`) with reproduction steps and evidence.
- GitHub Actions CI passes both jobs (API gate → UI + A11y + Visual) with downloadable HTML report artifact.
- `Test Summary Report` documents real metrics and a release recommendation.

---

## 7. Risks & Mitigations

| Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|
| Public site downtime or slowness | Medium | High | `retries: 2` in CI, reasonable timeouts (`30s`), documented in summary |
| Ads obscuring UI elements | High | Medium | Block ad/consent scripts via `context.route()` fixture |
| Duplicate email collisions across runs | Medium | Medium | Unique timestamp/random email generator + API teardown |
| Windows vs. Linux font rendering diffs in screenshots | High | Low | Generate and compare visual baselines on Ubuntu Linux CI only |

---

## 8. Defect Severity vs. Priority Matrix

| Term | Meaning | Example |
|---|---|---|
| **Severity** | *Technical impact* on the system | Checkout crashes (`Critical`) vs. misaligned icon (`Low`) |
| **Priority** | *Business urgency* to fix | Broken logo on homepage (`Low` severity, `High` priority) vs. rare admin edge case (`Medium` severity, `Low` priority) |

- **Critical / Blocker:** Core journey (signup, login, checkout, API outage) completely unusable.
- **High:** Major feature broken with no easy workaround.
- **Medium:** Feature works partially or has a clear workaround; misleading error message.
- **Low:** Minor UI alignment, typo, or cosmetic defect.
