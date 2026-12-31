# Test Summary Report — storefront-qa

> **System Under Test:** [Automation Exercise](https://automationexercise.com)  
> **Report Date:** 2026-12-31  
> **CI Repository:** [Soham117/storefront-qa](https://github.com/Soham117/storefront-qa)

---

## 1. Execution Summary (Verified Results)

| Layer | Planned TCs | Verified Result | Key Timing | Notes |
|---|---:|---|---|---|
| **API (`REQ-06..08`)** | 15 | **15 / 15 Pass** | `9.0s` local (`16s` CI) | Zod contract validation + `AccountClient` refactor |
| **UI E2E (`REQ-01..05`)** | 10 | **10 / 10 Pass** | `35.9s` local (`32s` CI) | Page Object Model + ad-blocking fixture + API setup/cleanup |
| **Accessibility (`REQ-09`)** | 4 | **4 / 4 Pass (allowlisted)** | `7.1s` local | Full WCAG JSON attached; real external violations baselined |
| **Visual (`REQ-09`)** | 2 | **Pending Ubuntu Baseline** | — | Trigger `update_visual_baselines` workflow input on Ubuntu CI |
| **Total** | **31** | **29 automated verified · 2 awaiting Ubuntu PNG baselines** | — | Zero fabricated pass counts |

---

## 2. Notable Findings & Real Engineering Moments

1. **API Contract Quirk Verified (`REQ-06..08`):** Negative endpoints (`POST /api/productsList`, `PUT /api/brandsList`, `DELETE /api/verifyLogin`, missing `search_product` / `email`) return **HTTP `200 OK`** with the error code inside JSON `responseCode` (`400`/`404`/`405`). Tests assert **both** layers.
2. **UI Timing Root-Cause Fix (`TC-09`):** Initial UI run passed 9/10; Playwright’s auto-saved screenshot & `error-context.md` revealed `"Proceed To Checkout"` is a JS-bound anchor without an `href`. Waiting for `waitForLoadState('load')` fixed navigation cleanly without hardcoded sleeps.
3. **CI Fast-Gate Proof (PR #3):** On PR #3 (run `52947097611`), `API Tests (Fast Gate)` hit a transient failure and **`needs: api-tests` automatically skipped `UI E2E Tests`**, saving runner minutes. Thirty seconds later on `main` (run `52947118137`, identical code), both jobs passed (**48s** total).
4. **Live Accessibility Defects (`TC-26..29`):** Initial `@axe-core/playwright` discovery scans flagged real external WCAG 2.1 AA issues on `automationexercise.com`:
   - `critical: button-name` — 1 node on `/`, `/login`, `/view_cart`; 2 nodes on `/products`
   - `serious: color-contrast` — 38 nodes on `/`, 35 on `/products`, 1 on `/login`, 4 on `/view_cart`
   - `serious: link-name` — 4 nodes on `/`

---

## 3. Release Readiness Assessment
- **Core Functional & API Health:** **Green** — all 15 API and 10 UI critical journeys pass locally and on Ubuntu Linux CI (`main` run `52947118137`).
- **Accessibility & Visual Follow-ups:** Complete Jira ticket logging for the 3 verified WCAG findings, run the manual exploratory charters (`docs/04-exploratory-notes.md`), and generate the 2 Ubuntu Linux visual baseline PNGs via `workflow_dispatch`.
- **Recommendation:** Core functional storefront flows are stable for a demo/practice release; **accessibility fixes** (`button-name`, `color-contrast`, `link-name`) should be prioritized before any production accessibility sign-off.
