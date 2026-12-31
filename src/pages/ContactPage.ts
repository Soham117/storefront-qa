import { Locator, Page } from '@playwright/test';

export interface ContactInquiry {
  name: string;
  email: string;
  subject: string;
  message: string;
}

/**
 * Page Object for /contact_us inquiry form.
 */
export class ContactPage {
  readonly successBanner: Locator;

  constructor(private readonly page: Page) {
    this.successBanner = page.locator('.status.alert.alert-success');
  }

  async goto(): Promise<void> {
    await this.page.goto('/contact_us');
  }

  async submitInquiry(inquiry: ContactInquiry): Promise<void> {
    await this.page.locator('[data-qa="name"]').fill(inquiry.name);
    await this.page.locator('[data-qa="email"]').fill(inquiry.email);
    await this.page.locator('[data-qa="subject"]').fill(inquiry.subject);
    await this.page.locator('[data-qa="message"]').fill(inquiry.message);

    // Register dialog handler BEFORE clicking Submit because Playwright
    // auto-dismisses confirm() popups unless explicitly accepted.
    this.page.once('dialog', (dialog) => dialog.accept());
    await this.page.locator('[data-qa="submit-button"]').click();
  }
}
