import { test, expect } from '@playwright/test';
import { AccountClient } from '../../src/api/AccountClient';
import { AuthPage } from '../../src/pages/AuthPage';
import { blockAdsAndConsent } from '../../src/utils/network';
import { buildUniqueUser } from '../../src/utils/test-data';

/**
 * Step 3B (Refactored with Page Object Model):
 * Tests now read like plain user checklists while selectors live inside AuthPage.
 */
test.describe('Authentication & Registration UI (REQ-01, REQ-02)', () => {
  test.beforeEach(async ({ context }) => {
    await blockAdsAndConsent(context);
  });

  test('TC-01: Register new user with unique email and delete account', { tag: '@smoke' }, async ({ page }) => {
    const auth = new AuthPage(page);
    const user = buildUniqueUser();

    await auth.goto();
    await auth.startSignup(user.name, user.email);
    await expect(page.getByText('Enter Account Information')).toBeVisible();

    await auth.completeRegistrationForm(user);
    await expect(auth.accountCreatedBanner).toBeVisible();
    await auth.continueButton.click();

    await expect(page.getByText(`Logged in as ${user.name}`)).toBeVisible();

    await auth.deleteAccountLink.click();
    await expect(auth.accountDeletedBanner).toBeVisible();
    await auth.continueButton.click();
  });

  test('TC-02: Reject signup with an already-existing email', { tag: '@regression' }, async ({ page, request }) => {
    const accounts = new AccountClient(request);
    const auth = new AuthPage(page);
    const user = buildUniqueUser();
    await accounts.createAccount(user);

    try {
      await auth.goto();
      await auth.startSignup('Duplicate Tester', user.email);

      await expect(page.getByText('Email Address already exist!')).toBeVisible();
      await expect(page).toHaveURL(/\/signup|\/login/);
    } finally {
      await accounts.deleteAccount(user.email, user.password);
    }
  });

  test('TC-03: Log in with valid credentials and log out', { tag: '@smoke' }, async ({ page, request }) => {
    const accounts = new AccountClient(request);
    const auth = new AuthPage(page);
    const user = buildUniqueUser();
    await accounts.createAccount(user);

    try {
      await auth.goto();
      await auth.login(user.email, user.password);
      await expect(page.getByText(`Logged in as ${user.name}`)).toBeVisible();

      await auth.logoutLink.click();
      await expect(page).toHaveURL(/\/login/);
      await expect(page.getByText('Login to your account')).toBeVisible();
    } finally {
      await accounts.deleteAccount(user.email, user.password);
    }
  });

  test('TC-04: Reject login with invalid password', { tag: '@regression' }, async ({ page, request }) => {
    const accounts = new AccountClient(request);
    const auth = new AuthPage(page);
    const user = buildUniqueUser();
    await accounts.createAccount(user);

    try {
      await auth.goto();
      await auth.login(user.email, 'WrongPassword123!');

      await expect(page.getByText('Your email or password is incorrect!')).toBeVisible();
    } finally {
      await accounts.deleteAccount(user.email, user.password);
    }
  });

  test('TC-05: Block login submit when email and password are empty', { tag: '@regression' }, async ({ page }) => {
    const auth = new AuthPage(page);

    await auth.goto();
    await auth.loginButton.click();

    expect(await auth.isLoginEmailMissing()).toBe(true);
    await expect(page).toHaveURL(/\/login/);
  });
});
