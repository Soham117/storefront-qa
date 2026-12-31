import { test, expect } from '@playwright/test';
import { blockAdsAndConsent } from '../../src/utils/network';

test.describe('Contact Us Form UI (REQ-05)', () => {
  test.beforeEach(async ({ context }) => {
    await blockAdsAndConsent(context);
  });

  test('TC-10: Submit Contact Us form with valid details', { tag: '@regression' }, async ({ page }) => {
    await page.goto('/contact_us');
    await page.locator('[data-qa="name"]').fill('Storefront QA');
    await page.locator('[data-qa="email"]').fill('sfq_contact@example.com');
    await page.locator('[data-qa="subject"]').fill('Automated Contact Form Check');
    await page.locator('[data-qa="message"]').fill('Testing Contact Us submission flow via Playwright.');

    // Register dialog listener BEFORE clicking Submit because Playwright
    // auto-dismisses browser confirm() popups unless explicitly accepted.
    page.once('dialog', (dialog) => dialog.accept());
    await page.locator('[data-qa="submit-button"]').click();

    await expect(page.locator('.status.alert.alert-success')).toContainText(
      'Success! Your details have been submitted successfully.',
    );
  });
});
