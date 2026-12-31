import { Locator, Page } from '@playwright/test';
import { TestUser } from '../utils/test-data';

/**
 * Page Object for /login and account registration/deletion flows.
 * Keeps every selector in one place — if a button ID changes, update it here once.
 */
export class AuthPage {
  readonly loginEmailInput: Locator;
  readonly loginPasswordInput: Locator;
  readonly loginButton: Locator;
  readonly signupNameInput: Locator;
  readonly signupEmailInput: Locator;
  readonly signupButton: Locator;
  readonly accountCreatedBanner: Locator;
  readonly accountDeletedBanner: Locator;
  readonly continueButton: Locator;
  readonly logoutLink: Locator;
  readonly deleteAccountLink: Locator;

  constructor(private readonly page: Page) {
    this.loginEmailInput = page.locator('[data-qa="login-email"]');
    this.loginPasswordInput = page.locator('[data-qa="login-password"]');
    this.loginButton = page.locator('[data-qa="login-button"]');
    this.signupNameInput = page.locator('[data-qa="signup-name"]');
    this.signupEmailInput = page.locator('[data-qa="signup-email"]');
    this.signupButton = page.locator('[data-qa="signup-button"]');
    this.accountCreatedBanner = page.locator('[data-qa="account-created"]');
    this.accountDeletedBanner = page.locator('[data-qa="account-deleted"]');
    this.continueButton = page.locator('[data-qa="continue-button"]');
    this.logoutLink = page.getByRole('link', { name: 'Logout' });
    this.deleteAccountLink = page.getByRole('link', { name: 'Delete Account' });
  }

  async goto(): Promise<void> {
    await this.page.goto('/login');
  }

  async login(email: string, password: string): Promise<void> {
    await this.loginEmailInput.fill(email);
    await this.loginPasswordInput.fill(password);
    await this.loginButton.click();
  }

  async startSignup(name: string, email: string): Promise<void> {
    await this.signupNameInput.fill(name);
    await this.signupEmailInput.fill(email);
    await this.signupButton.click();
  }

  async completeRegistrationForm(user: TestUser): Promise<void> {
    await this.page.locator('#id_gender1').check();
    await this.page.locator('[data-qa="password"]').fill(user.password);
    await this.page.locator('[data-qa="days"]').selectOption(user.birth_date);
    await this.page.locator('[data-qa="months"]').selectOption(user.birth_month);
    await this.page.locator('[data-qa="years"]').selectOption(user.birth_year);
    await this.page.locator('[data-qa="first_name"]').fill(user.firstname);
    await this.page.locator('[data-qa="last_name"]').fill(user.lastname);
    await this.page.locator('[data-qa="company"]').fill(user.company);
    await this.page.locator('[data-qa="address"]').fill(user.address1);
    await this.page.locator('[data-qa="country"]').selectOption(user.country);
    await this.page.locator('[data-qa="state"]').fill(user.state);
    await this.page.locator('[data-qa="city"]').fill(user.city);
    await this.page.locator('[data-qa="zipcode"]').fill(user.zipcode);
    await this.page.locator('[data-qa="mobile_number"]').fill(user.mobile_number);
    await this.page.locator('[data-qa="create-account"]').click();
  }

  async isLoginEmailMissing(): Promise<boolean> {
    return this.loginEmailInput.evaluate((el: HTMLInputElement) => el.validity.valueMissing);
  }
}
