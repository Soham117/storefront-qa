import { test, expect } from '@playwright/test';
import { blockAdsAndConsent } from '../../src/utils/network';

test.describe('Product Catalog & Search UI (REQ-03)', () => {
  test.beforeEach(async ({ context }) => {
    await blockAdsAndConsent(context);
  });

  test('TC-06: Search products with valid keyword returns matching items', { tag: '@smoke' }, async ({ page }) => {
    await page.goto('/products');
    await page.locator('#search_product').fill('Blue Top');
    await page.locator('#submit_search').click();

    await expect(page.getByRole('heading', { name: 'Searched Products' })).toBeVisible();
    const cards = page.locator('.features_items .product-image-wrapper');
    await expect(cards.first()).toBeVisible();
    await expect(cards.first()).toContainText(/Blue Top/i);
  });

  test('TC-07: Search products with nonsense keyword returns zero items', { tag: '@regression' }, async ({ page }) => {
    await page.goto('/products');
    await page.locator('#search_product').fill('zzzxxyy_no_product_999');
    await page.locator('#submit_search').click();

    await expect(page.getByRole('heading', { name: 'Searched Products' })).toBeVisible();
    await expect(page.locator('.features_items .product-image-wrapper')).toHaveCount(0);
  });
});
