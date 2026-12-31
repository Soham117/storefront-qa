import { expect, Locator, Page } from '@playwright/test';

export interface DemoPaymentDetails {
  nameOnCard: string;
  cardNumber: string;
  cvc: string;
  expiryMonth: string;
  expiryYear: string;
}

/**
 * Page Object for /view_cart, /checkout, and /payment flows.
 */
export class CartCheckoutPage {
  readonly firstCartRow: Locator;
  readonly proceedToCheckoutButton: Locator;
  readonly deliveryAddressBox: Locator;
  readonly orderCommentInput: Locator;
  readonly placeOrderLink: Locator;
  readonly orderPlacedBanner: Locator;

  constructor(private readonly page: Page) {
    this.firstCartRow = page.locator('#cart_info_table tbody tr').first();
    this.proceedToCheckoutButton = page.locator('a.check_out');
    this.deliveryAddressBox = page.locator('#address_delivery');
    this.orderCommentInput = page.locator('textarea[name="message"]');
    this.placeOrderLink = page.getByRole('link', { name: 'Place Order' });
    this.orderPlacedBanner = page.locator('[data-qa="order-placed"]');
  }

  async proceedToCheckout(): Promise<void> {
    await expect(this.page).toHaveURL(/\/view_cart/);
    // "Proceed To Checkout" has no href and binds via jQuery on page load;
    // waiting for load prevents clicking before the click handler is attached.
    await this.page.waitForLoadState('load');
    await this.proceedToCheckoutButton.click();
    await expect(this.page).toHaveURL(/\/checkout/);
  }

  async placeOrder(comment: string): Promise<void> {
    await this.orderCommentInput.fill(comment);
    await this.placeOrderLink.click();
  }

  async submitDemoPayment(details: DemoPaymentDetails): Promise<void> {
    await this.page.locator('[data-qa="name-on-card"]').fill(details.nameOnCard);
    await this.page.locator('[data-qa="card-number"]').fill(details.cardNumber);
    await this.page.locator('[data-qa="cvc"]').fill(details.cvc);
    await this.page.locator('[data-qa="expiry-month"]').fill(details.expiryMonth);
    await this.page.locator('[data-qa="expiry-year"]').fill(details.expiryYear);
    await this.page.locator('[data-qa="pay-button"]').click();
  }
}
