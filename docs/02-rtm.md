# Requirements Traceability Matrix (RTM)

Links every requirement (`REQ-XX`) to its test cases (`TC-XX`), execution layer, tag, planned spec file, and live status.

> **Status values:** `Not Run` · `Pass` · `Fail` · `Blocked`  
> *(All statuses start as `Not Run` and will be updated only after real execution.)*

| REQ ID | Requirement Summary | TC ID | Layer | Tag | Technique | Planned Spec File | Status |
|---|---|---|---|---|---|---|---|
| `REQ-01` | User can register a new account | `TC-01` | UI | `@smoke` | Positive E2E | `tests/ui/auth.ui.spec.ts` | Pass |
| `REQ-02` | Auth rejects duplicates, bad passwords & empty fields; supports valid login/logout | `TC-02` | UI | `@regression` | Negative / EP | `tests/ui/auth.ui.spec.ts` | Pass |
| `REQ-02` | Auth rejects duplicates, bad passwords & empty fields; supports valid login/logout | `TC-03` | UI | `@smoke` | Positive | `tests/ui/auth.ui.spec.ts` | Pass |
| `REQ-02` | Auth rejects duplicates, bad passwords & empty fields; supports valid login/logout | `TC-04` | UI | `@regression` | Negative / EP | `tests/ui/auth.ui.spec.ts` | Pass |
| `REQ-02` | Auth rejects duplicates, bad passwords & empty fields; supports valid login/logout | `TC-05` | UI | `@regression` | Boundary / Required | `tests/ui/auth.ui.spec.ts` | Pass |
| `REQ-03` | User can search products by keyword | `TC-06` | UI | `@smoke` | Positive | `tests/ui/catalog.ui.spec.ts` | Pass |
| `REQ-03` | User can search products by keyword | `TC-07` | UI | `@regression` | Negative / Boundary | `tests/ui/catalog.ui.spec.ts` | Pass |
| `REQ-04` | User can add products to cart and complete checkout | `TC-08` | UI | `@smoke` | Positive | `tests/ui/cart-checkout.ui.spec.ts` | Pass |
| `REQ-04` | User can add products to cart and complete checkout | `TC-09` | UI | `@regression` | Positive E2E | `tests/ui/cart-checkout.ui.spec.ts` | Pass |
| `REQ-05` | User can submit the Contact Us inquiry form | `TC-10` | UI | `@regression` | Positive | `tests/ui/contact.ui.spec.ts` | Pass |
| `REQ-06` | Products & Brands API returns valid lists and rejects unsupported methods | `TC-11` | API | `@smoke` | Positive + Schema | `tests/api/products.api.spec.ts` | Pass |
| `REQ-06` | Products & Brands API returns valid lists and rejects unsupported methods | `TC-12` | API | `@regression` | Negative / Method | `tests/api/products.api.spec.ts` | Pass |
| `REQ-06` | Products & Brands API returns valid lists and rejects unsupported methods | `TC-13` | API | `@smoke` | Positive + Schema | `tests/api/products.api.spec.ts` | Pass |
| `REQ-06` | Products & Brands API returns valid lists and rejects unsupported methods | `TC-14` | API | `@regression` | Negative / Method | `tests/api/products.api.spec.ts` | Pass |
| `REQ-07` | Search Product API filters results and handles missing/empty queries | `TC-15` | API | `@smoke` | Positive + Schema | `tests/api/products.api.spec.ts` | Pass |
| `REQ-07` | Search Product API filters results and handles missing/empty queries | `TC-16` | API | `@regression` | Boundary | `tests/api/products.api.spec.ts` | Pass |
| `REQ-07` | Search Product API filters results and handles missing/empty queries | `TC-17` | API | `@regression` | Negative / BVA | `tests/api/products.api.spec.ts` | Pass |
| `REQ-08` | Account & Auth API supports full account lifecycle and rejects bad requests | `TC-18` | API | `@smoke` | Positive CRUD | `tests/api/account.api.spec.ts` | Pass |
| `REQ-08` | Account & Auth API supports full account lifecycle and rejects bad requests | `TC-19` | API | `@regression` | Negative / EP | `tests/api/account.api.spec.ts` | Pass |
| `REQ-08` | Account & Auth API supports full account lifecycle and rejects bad requests | `TC-20` | API | `@smoke` | Positive | `tests/api/account.api.spec.ts` | Pass |
| `REQ-08` | Account & Auth API supports full account lifecycle and rejects bad requests | `TC-21` | API | `@regression` | Negative / EP | `tests/api/account.api.spec.ts` | Pass |
| `REQ-08` | Account & Auth API supports full account lifecycle and rejects bad requests | `TC-22` | API | `@regression` | Negative / BVA | `tests/api/account.api.spec.ts` | Pass |
| `REQ-08` | Account & Auth API supports full account lifecycle and rejects bad requests | `TC-23` | API | `@regression` | Negative / Method | `tests/api/account.api.spec.ts` | Pass |
| `REQ-08` | Account & Auth API supports full account lifecycle and rejects bad requests | `TC-24` | API | `@regression` | Positive CRUD | `tests/api/account.api.spec.ts` | Pass |
| `REQ-08` | Account & Auth API supports full account lifecycle and rejects bad requests | `TC-25` | API | `@smoke` | Positive CRUD | `tests/api/account.api.spec.ts` | Pass |
| `REQ-09` | Key pages meet automated accessibility & visual regression baselines | `TC-26` | A11y | `@regression` | WCAG Scan | `tests/quality/accessibility.spec.ts` | Pass (known baseline logged) |
| `REQ-09` | Key pages meet automated accessibility & visual regression baselines | `TC-27` | A11y | `@regression` | WCAG Scan | `tests/quality/accessibility.spec.ts` | Pass (known baseline logged) |
| `REQ-09` | Key pages meet automated accessibility & visual regression baselines | `TC-28` | A11y | `@regression` | WCAG Scan | `tests/quality/accessibility.spec.ts` | Pass (known baseline logged) |
| `REQ-09` | Key pages meet automated accessibility & visual regression baselines | `TC-29` | A11y | `@regression` | WCAG Scan | `tests/quality/accessibility.spec.ts` | Pass (known baseline logged) |
| `REQ-09` | Key pages meet automated accessibility & visual regression baselines | `TC-30` | Visual | `@regression` | Snapshot Diff | `tests/quality/visual.spec.ts` | Pending Ubuntu Baseline |
| `REQ-09` | Key pages meet automated accessibility & visual regression baselines | `TC-31` | Visual | `@regression` | Snapshot Diff | `tests/quality/visual.spec.ts` | Pending Ubuntu Baseline |

## Coverage Summary
- **Requirements covered:** 9 / 9 (`100%`)
- **Total planned test cases:** 31 (`15 API` · `10 UI` · `4 A11y` · `2 Visual`)
- **Smoke / Regression split:** `10 @smoke` · `21 @regression`
