import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { blockAdsAndConsent } from '../../src/utils/network';

/**
 * Accessibility tests (REQ-09) using @axe-core/playwright.
 *
 * Because we do not own automationexercise.com's source code, pre-existing
 * critical WCAG violations discovered during our initial live scan (2026-12-31)
 * are baselined below and tracked in docs/05-bug-reports.md.
 *
 * Every run still attaches the FULL violation JSON to the Playwright HTML report
 * and FAILS CI if any unexpected NEW critical WCAG violation appears.
 */
const KNOWN_CRITICAL_RULE_ALLOWLIST: Record<string, string[]> = {
  // Icon-only buttons missing accessible names (footer subscribe button, plus search button on /products)
  '/': ['button-name'],
  '/products': ['button-name'],
  '/login': ['button-name'],
  '/view_cart': ['button-name'],
};

const PAGES_TO_SCAN = [
  { id: 'TC-26', path: '/', label: 'Home page' },
  { id: 'TC-27', path: '/products', label: 'Products page' },
  { id: 'TC-28', path: '/login', label: 'Login/Signup page' },
  { id: 'TC-29', path: '/view_cart', label: 'Cart page' },
];

test.describe('Accessibility WCAG Scans (REQ-09)', () => {
  test.beforeEach(async ({ context }) => {
    await blockAdsAndConsent(context);
  });

  for (const target of PAGES_TO_SCAN) {
    test(`${target.id}: Automated axe-core WCAG scan on ${target.label} (${target.path})`, { tag: '@regression' }, async ({ page }, testInfo) => {
      // Heavy catalog pages (/) and (/products) can be slow on shared hosting
      test.setTimeout(60_000);
      await page.goto(target.path, { waitUntil: 'domcontentloaded' });
      await expect(page.locator('header')).toBeVisible();

      const results = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
        .analyze();

      // Attach full WCAG report so every issue stays visible in the HTML report
      await testInfo.attach(`axe-report-${target.id}.json`, {
        body: JSON.stringify(
          results.violations.map((v) => ({
            id: v.id,
            impact: v.impact,
            description: v.description,
            helpUrl: v.helpUrl,
            nodes: v.nodes.length,
          })),
          null,
          2,
        ),
        contentType: 'application/json',
      });

      const criticalRules = results.violations
        .filter((v) => v.impact === 'critical')
        .map((v) => v.id);

      const summary = results.violations.map(
        (v) => `${v.impact ?? 'unknown'}:${v.id}(${v.nodes.length})`,
      );
      console.log(`[${target.id} ${target.path}] ${results.violations.length} WCAG rules -> ${summary.join(', ') || 'none'}`);

      const allowlist = KNOWN_CRITICAL_RULE_ALLOWLIST[target.path] ?? [];
      const unexpectedCritical = criticalRules.filter((rule) => !allowlist.includes(rule));

      expect(
        unexpectedCritical,
        `Unexpected new critical WCAG rules on ${target.path}: ${unexpectedCritical.join(', ')}`,
      ).toEqual([]);
    });
  }
});
