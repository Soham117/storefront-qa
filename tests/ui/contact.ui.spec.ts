import { test, expect } from '@playwright/test';
import { ContactPage } from '../../src/pages/ContactPage';
import { blockAdsAndConsent } from '../../src/utils/network';

test.describe('Contact Us Form UI (REQ-05)', () => {
  test.beforeEach(async ({ context }) => {
    await blockAdsAndConsent(context);
  });

  test('TC-10: Submit Contact Us form with valid details', { tag: '@regression' }, async ({ page }) => {
    const contact = new ContactPage(page);

    await contact.goto();
    await contact.submitInquiry({
      name: 'Storefront QA',
      email: 'sfq_contact@example.com',
      subject: 'Automated Contact Form Check',
      message: 'Testing Contact Us submission flow via Playwright.',
    });

    await expect(contact.successBanner).toContainText(
      'Success! Your details have been submitted successfully.',
    );
  });
});
