import { test, expect } from '@playwright/test';
import { blockAdsAndConsent } from '../../src/utils/network';

/**
 * Visual regression tests (REQ-09).
 *
 * Baseline PNGs MUST be generated on Ubuntu Linux (GitHub Actions CI) rather
 * than Windows, because OS font rendering differs slightly between platforms.
 *
 * To generate/refresh Ubuntu baselines:
 *   GitHub -> Actions -> QA Pipeline -> Run workflow -> check "update_visual_baselines"
 * Download the "ubuntu-visual-baselines" artifact and commit the PNGs into:
 *   tests/quality/visual.spec.ts-snapshots/
 */
test.describe('Visual Regression Baselines (REQ-09)', () => {
  test.beforeEach(async ({ context }) => {
    await blockAdsAndConsent(context);
  });

  test('TC-30: Home page hero/navigation visual snapshot', { tag: '@regression' }, async ({ page }) => {
    test.setTimeout(60_000);
    await page.goto('/');
    await page.waitForLoadState('load');

    await expect(page).toHaveScreenshot('home-header-hero.png', {
      animations: 'disabled',
      maxDiffPixelRatio: 0.02,
      // Mask rotating carousel banner & any injected ad iframes
      mask: [page.locator('#slider-carousel'), page.locator('iframe')],
    });
  });

  test('TC-31: Login/Signup page visual snapshot', { tag: '@regression' }, async ({ page }) => {
    await page.goto('/login');
    await page.waitForLoadState('load');

    await expect(page).toHaveScreenshot('login-page.png', {
      animations: 'disabled',
      maxDiffPixelRatio: 0.02,
      mask: [page.locator('iframe')],
    });
  });
});
