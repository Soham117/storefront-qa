import { test, expect } from '@playwright/test';
import { AccountClient } from '../../src/api/AccountClient';
import { blockAdsAndConsent } from '../../src/utils/network';
import { buildUniqueUser } from '../../src/utils/test-data';

test.describe('Cart & Checkout UI (REQ-04)', () => {
  test.beforeEach(async ({ context }) => {
    await blockAdsAndConsent(context);
  });

  test('TC-08: Add product to cart and verify name, price, and quantity', { tag: '@smoke' }, async ({ page }) => {
    await page.goto('/products');

    const firstCard = page.locator('.features_items .product-image-wrapper').first();
    const expectedName = (await firstCard.locator('.productinfo p').textContent())?.trim() ?? '';
    const expectedPrice = (await firstCard.locator('.productinfo h2').textContent())?.trim() ?? '';

    await firstCard.locator('.productinfo .add-to-cart').click();
    await page.locator('#cartModal').getByRole('link', { name: 'View Cart' }).click();

    const firstRow = page.locator('#cart_info_table tbody tr').first();
    await expect(firstRow.locator('.cart_description h4 a')).toHaveText(expectedName);
    await expect(firstRow.locator('.cart_price p')).toHaveText(expectedPrice);
    await expect(firstRow.locator('.cart_quantity button')).toHaveText('1');
    await expect(firstRow.locator('.cart_total_price')).toHaveText(expectedPrice);
  });

  test('TC-09: Complete checkout order as logged-in user', { tag: '@regression' }, async ({ page, request }) => {
    const accounts = new AccountClient(request);
    const user = buildUniqueUser();
    await accounts.createAccount(user);

    try {
      await page.goto('/login');
      await page.locator('[data-qa="login-email"]').fill(user.email);
      await page.locator('[data-qa="login-password"]').fill(user.password);
      await page.locator('[data-qa="login-button"]').click();
      await expect(page.getByText(`Logged in as ${user.name}`)).toBeVisible();

      await page.goto('/products');
      await page.locator('.features_items .product-image-wrapper').first().locator('.productinfo .add-to-cart').click();
      await page.locator('#cartModal').getByRole('link', { name: 'View Cart' }).click();
      await expect(page).toHaveURL(/\/view_cart/);
      // "Proceed To Checkout" has no href and binds via jQuery on page load;
      // wait for load before clicking so the handler is attached.
      await page.waitForLoadState('load');

      await page.locator('a.check_out').click();
      await expect(page).toHaveURL(/\/checkout/);
      await expect(page.locator('#address_delivery')).toContainText(user.address1);
      await page.locator('textarea[name="message"]').fill('QA portfolio checkout verification.');
      await page.getByRole('link', { name: 'Place Order' }).click();

      // Non-real demo payment details for Automation Exercise's mock form
      await page.locator('[data-qa="name-on-card"]').fill(user.name);
      await page.locator('[data-qa="card-number"]').fill('4242424242424242');
      await page.locator('[data-qa="cvc"]').fill('123');
      await page.locator('[data-qa="expiry-month"]').fill('12');
      await page.locator('[data-qa="expiry-year"]').fill('2030');
      await page.locator('[data-qa="pay-button"]').click();

      await expect(page.locator('[data-qa="order-placed"]')).toBeVisible();
      await expect(page.getByText('Congratulations! Your order has been confirmed!')).toBeVisible();
    } finally {
      await accounts.deleteAccount(user.email, user.password);
    }
  });
});
