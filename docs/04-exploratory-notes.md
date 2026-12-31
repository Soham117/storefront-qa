# Exploratory Testing Charters & Notes

> Exploratory testing = **unscripted, curiosity-driven bug hunting** with a clear goal and time limit (usually 15–20 minutes per charter).  
> Open Chrome/Brave **DevTools (`F12`) → Console & Network tabs** while testing so you catch hidden JS errors and failing requests!

---

## Charter 1 — Cart & Quantity Boundaries *(15 min)*
- **Goal:** Try to break cart math, quantity inputs, and empty-cart state.
- **Ideas to try:**
  - Set product quantity to `0`, `-1`, `999999`, `abc`, or `1.5` on a product detail page and click **Add to cart**.
  - Rapidly double-click **Add to cart** or the cart `X` delete button.
  - Refresh the page after adding items — do items and totals persist accurately?
  - Open `/view_cart` when empty and check button/navigation clarity.

## Charter 2 — Form Inputs & Validation *(15 min)*
- **Goal:** Stress-test Signup, Login, and Contact Us forms.
- **Ideas to try:**
  - Enter emails with spaces (` test@example.com `), missing `@`, or uppercase (`TEST@EXAMPLE.COM`).
  - Enter emojis, very long text (500+ chars), or special characters (`<script>alert(1)</script>`) in name/message fields *(confirm text is safely escaped, never executed!)*.
  - Submit Contact Us **without** a file upload and **with** an invalid email.
  - Press the browser **Back** button after submitting a form or placing an order.

## Charter 3 — Navigation, Layout & Ads *(10 min)*
- **Goal:** Look for broken links, overlapping elements, and weird responsive behavior.
- **Ideas to try:**
  - Resize the browser window narrow (mobile width ~375px): does text clip or overlap?
  - Click header links and footer links; watch DevTools **Network** tab for `404` / `500` errors.
  - Watch DevTools **Console** tab for red JavaScript errors while browsing.

## Charter 4 — Keyboard-Only Accessibility Check *(10 min)*
*(Automated `axe-core` catches ~30–50% of accessibility bugs — manual keyboard testing catches the rest!)*
- **Goal:** Try using Home, Products, and Login **without touching your mouse**.
- **Checklist:**
  - [ ] Press `Tab` repeatedly — can you always clearly see which link/button is focused?
  - [ ] Does focus move in a logical top-to-bottom, left-to-right order?
  - [ ] Can you open a product, use search, and submit Login using only `Tab` + `Enter` / `Space`?
  - [ ] Do modals (like "Added to cart!") trap focus cleanly and close with `Escape` or `Tab → Continue Shopping`?

---

## Session Observations Log
*(Fill this in as you test — then turn real defects into Jira `SFQ` tickets and record them in [05-bug-reports.md](./05-bug-reports.md)!)*

| Date | Charter | Area Tested | Observation / Potential Bug | Evidence Saved? | Jira Ticket |
|---|---|---|---|---|---|
| *(pending)* | — | — | *(Complete your 30–45 min session and record real findings here.)* | — | — |
