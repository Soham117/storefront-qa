# Bug Reports & Jira Summary (`SFQ`)

Full bug tickets are tracked in **Jira Cloud (`SFQ` — Storefront QA)**.  
This file mirrors confirmed defects inside GitHub so anyone reviewing the repository can see every bug without needing a Jira login.

> **Evidence screenshots:** Save bug evidence PNGs inside `docs/screenshots/` (e.g., `sfq-1-cart-negative-qty.png`) and link them from the table below.

---

## Confirmed Bug Summary Table

| Jira Key | Title | Layer | Severity | Priority | Status | Related TC / Charter | Evidence |
|---|---|---|---|---|---|---|---|
| *(None logged yet)* | *(Run exploratory charters in `04-exploratory-notes.md` and Phases 2–4 automation to log real defects only.)* | — | — | — | — | — | — |

---

## Jira Bug Report Template (Copy & Paste into `+ Create → Bug`)

```text
Work type: Bug
Summary: [Area] Short, clear description of what is wrong
         Example: [Cart] Product detail page allows negative quantity (-1) to be added to cart

Description:
**Environment:**
- URL: https://automationexercise.com/...
- Browser / OS: Chrome <version> / Windows 11
- Account type: Guest / Logged-in

**Preconditions:**
- (What must be true before Step 1)

**Steps to Reproduce:**
1. Go to ...
2. Enter ...
3. Click ...

**Expected Result:**
- (What should happen)

**Actual Result:**
- (What actually happened)

**Evidence:**
- Attach screenshot / screen recording / DevTools Console or Network screenshot

**Severity:** Critical / High / Medium / Low
**Priority:** High / Medium / Low
```

---

## Quick Reminder: Severity vs. Priority
- **Severity** = How badly it breaks the software technically.
- **Priority** = How urgently the business wants it fixed.
*(You can have a High-Severity / Low-Priority bug, or a Low-Severity / High-Priority bug like a typo in the company name on the homepage.)*
