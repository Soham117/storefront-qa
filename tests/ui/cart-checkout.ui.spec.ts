import { test, expect } from '@playwright/test';
import { AccountClient } from '../../src/api/AccountClient';
import { AuthPage } from '../../src/pages/AuthPage';
import { CartCheckoutPage } from '../../src/pages/CartCheckoutPage';
import { ProductsPage } from '../../src/pages/ProductsPage';
import { blockAdsAndConsent } from '../../src/utils/network';
import { buildUniqueUser } from '../../src/utils/test-data';

test.describe('Cart & Checkout UI (REQ-04)', () => {
  test.beforeEach(async ({ context }) => {
    await blockAdsAndConsent(context);
  });

  test('TC-08: Add product to cart and verify name, price, and quantity', { tag: '@smoke' }, async ({ page }) => {
    const products = new ProductsPage(page);
    const cart = new CartCheckoutPage(page);

    await products.goto();
    const added = await products.addFirstProductToCartAndOpenCart();

    await expect(cart.firstCartRow.locator('.cart_description h4 a')).toHaveText(added.name);
    await expect(cart.firstCartRow.locator('.cart_price p')).toHaveText(added.price);
    await expect(cart.firstCartRow.locator('.cart_quantity button')).toHaveText('1');
    await expect(cart.firstCartRow.locator('.cart_total_price')).toHaveText(added.price);
  });

  test('TC-09: Complete checkout order as logged-in user', { tag: '@regression' }, async ({ page, request }) => {
    const accounts = new AccountClient(request);
    const auth = new AuthPage(page);
    const products = new ProductsPage(page);
    const cart = new CartCheckoutPage(page);
    const user = buildUniqueUser();
    await accounts.createAccount(user);

    try {
      await auth.goto();
      await auth.login(user.email, user.password);
      await expect(page.getByText(`Logged in as ${user.name}`)).toBeVisible();

      await products.goto();
      await products.addFirstProductToCartAndOpenCart();

      await cart.proceedToCheckout();
      await expect(cart.deliveryAddressBox).toContainText(user.address1);
      await cart.placeOrder('QA portfolio checkout verification.');

      // Non-real demo payment details for Automation Exercise's mock form
      await cart.submitDemoPayment({
        nameOnCard: user.name,
        cardNumber: '4242424242424242',
        cvc: '123',
        expiryMonth: '12',
        expiryYear: '2030',
      });

      await expect(cart.orderPlacedBanner).toBeVisible();
      await expect(page.getByText('Congratulations! Your order has been confirmed!')).toBeVisible();
    } finally {
      await accounts.deleteAccount(user.email, user.password);
    }
  });
});
