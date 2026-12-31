import { Locator, Page } from '@playwright/test';

export interface ProductSummary {
  name: string;
  price: string;
}

/**
 * Page Object for /products (catalog browsing, search, and add-to-cart modal).
 */
export class ProductsPage {
  readonly searchInput: Locator;
  readonly searchButton: Locator;
  readonly searchedProductsHeading: Locator;
  readonly productCards: Locator;
  readonly viewCartModalLink: Locator;

  constructor(private readonly page: Page) {
    this.searchInput = page.locator('#search_product');
    this.searchButton = page.locator('#submit_search');
    this.searchedProductsHeading = page.getByRole('heading', { name: 'Searched Products' });
    this.productCards = page.locator('.features_items .product-image-wrapper');
    this.viewCartModalLink = page.locator('#cartModal').getByRole('link', { name: 'View Cart' });
  }

  async goto(): Promise<void> {
    await this.page.goto('/products');
  }

  async search(term: string): Promise<void> {
    await this.searchInput.fill(term);
    await this.searchButton.click();
  }

  async addFirstProductToCartAndOpenCart(): Promise<ProductSummary> {
    const firstCard = this.productCards.first();
    const name = (await firstCard.locator('.productinfo p').textContent())?.trim() ?? '';
    const price = (await firstCard.locator('.productinfo h2').textContent())?.trim() ?? '';

    await firstCard.locator('.productinfo .add-to-cart').click();
    await this.viewCartModalLink.click();

    return { name, price };
  }
}
