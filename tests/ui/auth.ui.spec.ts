import { test, expect } from '@playwright/test';
import { AccountClient } from '../../src/api/AccountClient';
import { blockAdsAndConsent } from '../../src/utils/network';
import { buildUniqueUser } from '../../src/utils/test-data';

/**
 * Step 3A (Plain version): Selectors and page interactions live directly inside tests.
 * In Step 3B we refactor these into Page Objects (src/pages/AuthPage.ts) so you can
 * compare before vs. after directly on GitHub!
 */
test.describe('Authentication & Registration UI (REQ-01, REQ-02)', () => {
  test.beforeEach(async ({ context }) => {
    await blockAdsAndConsent(context);
  });

  test('TC-01: Register new user with unique email and delete account', { tag: '@smoke' }, async ({ page }) => {
    const user = buildUniqueUser();

    await page.goto('/login');
    await page.locator('[data-qa="signup-name"]').fill(user.name);
    await page.locator('[data-qa="signup-email"]').fill(user.email);
    await page.locator('[data-qa="signup-button"]').click();

    await expect(page.getByText('Enter Account Information')).toBeVisible();
    await page.locator('#id_gender1').check();
    await page.locator('[data-qa="password"]').fill(user.password);
    await page.locator('[data-qa="days"]').selectOption(user.birth_date);
    await page.locator('[data-qa="months"]').selectOption(user.birth_month);
    await page.locator('[data-qa="years"]').selectOption(user.birth_year);
    await page.locator('[data-qa="first_name"]').fill(user.firstname);
    await page.locator('[data-qa="last_name"]').fill(user.lastname);
    await page.locator('[data-qa="company"]').fill(user.company);
    await page.locator('[data-qa="address"]').fill(user.address1);
    await page.locator('[data-qa="country"]').selectOption(user.country);
    await page.locator('[data-qa="state"]').fill(user.state);
    await page.locator('[data-qa="city"]').fill(user.city);
    await page.locator('[data-qa="zipcode"]').fill(user.zipcode);
    await page.locator('[data-qa="mobile_number"]').fill(user.mobile_number);
    await page.locator('[data-qa="create-account"]').click();

    await expect(page.locator('[data-qa="account-created"]')).toBeVisible();
    await page.locator('[data-qa="continue-button"]').click();

    await expect(page.getByText(`Logged in as ${user.name}`)).toBeVisible();

    await page.getByRole('link', { name: 'Delete Account' }).click();
    await expect(page.locator('[data-qa="account-deleted"]')).toBeVisible();
    await page.locator('[data-qa="continue-button"]').click();
  });

  test('TC-02: Reject signup with an already-existing email', { tag: '@regression' }, async ({ page, request }) => {
    const accounts = new AccountClient(request);
    const user = buildUniqueUser();
    await accounts.createAccount(user);

    try {
      await page.goto('/login');
      await page.locator('[data-qa="signup-name"]').fill('Duplicate Tester');
      await page.locator('[data-qa="signup-email"]').fill(user.email);
      await page.locator('[data-qa="signup-button"]').click();

      await expect(page.getByText('Email Address already exist!')).toBeVisible();
      await expect(page).toHaveURL(/\/signup|\/login/);
    } finally {
      await accounts.deleteAccount(user.email, user.password);
    }
  });

  test('TC-03: Log in with valid credentials and log out', { tag: '@smoke' }, async ({ page, request }) => {
    const accounts = new AccountClient(request);
    const user = buildUniqueUser();
    await accounts.createAccount(user);

    try {
      await page.goto('/login');
      await page.locator('[data-qa="login-email"]').fill(user.email);
      await page.locator('[data-qa="login-password"]').fill(user.password);
      await page.locator('[data-qa="login-button"]').click();

      await expect(page.getByText(`Logged in as ${user.name}`)).toBeVisible();

      await page.getByRole('link', { name: 'Logout' }).click();
      await expect(page).toHaveURL(/\/login/);
      await expect(page.getByText('Login to your account')).toBeVisible();
    } finally {
      await accounts.deleteAccount(user.email, user.password);
    }
  });

  test('TC-04: Reject login with invalid password', { tag: '@regression' }, async ({ page, request }) => {
    const accounts = new AccountClient(request);
    const user = buildUniqueUser();
    await accounts.createAccount(user);

    try {
      await page.goto('/login');
      await page.locator('[data-qa="login-email"]').fill(user.email);
      await page.locator('[data-qa="login-password"]').fill('WrongPassword123!');
      await page.locator('[data-qa="login-button"]').click();

      await expect(page.getByText('Your email or password is incorrect!')).toBeVisible();
    } finally {
      await accounts.deleteAccount(user.email, user.password);
    }
  });

  test('TC-05: Block login submit when email and password are empty', { tag: '@regression' }, async ({ page }) => {
    await page.goto('/login');
    await page.locator('[data-qa="login-button"]').click();

    const isEmailMissing = await page
      .locator('[data-qa="login-email"]')
      .evaluate((el: HTMLInputElement) => el.validity.valueMissing);
    expect(isEmailMissing).toBe(true);
    await expect(page).toHaveURL(/\/login/);
  });
});
