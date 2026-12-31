import { test, expect } from '@playwright/test';
import { ProductsPage } from '../../src/pages/ProductsPage';
import { blockAdsAndConsent } from '../../src/utils/network';

test.describe('Product Catalog & Search UI (REQ-03)', () => {
  test.beforeEach(async ({ context }) => {
    await blockAdsAndConsent(context);
  });

  test('TC-06: Search products with valid keyword returns matching items', { tag: '@smoke' }, async ({ page }) => {
    const products = new ProductsPage(page);

    await products.goto();
    await products.search('Blue Top');

    await expect(products.searchedProductsHeading).toBeVisible();
    await expect(products.productCards.first()).toBeVisible();
    await expect(products.productCards.first()).toContainText(/Blue Top/i);
  });

  test('TC-07: Search products with nonsense keyword returns zero items', { tag: '@regression' }, async ({ page }) => {
    const products = new ProductsPage(page);

    await products.goto();
    await products.search('zzzxxyy_no_product_999');

    await expect(products.searchedProductsHeading).toBeVisible();
    await expect(products.productCards).toHaveCount(0);
  });
});
