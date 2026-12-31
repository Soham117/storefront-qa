import { test, expect } from '@playwright/test';
import {
  apiMessageResponseSchema,
  brandsListResponseSchema,
  productsListResponseSchema,
} from '../../src/schemas/api.schemas';

test.describe('Products, Brands & Search API (REQ-06, REQ-07)', () => {
  test('TC-11: GET /api/productsList returns 200 and matches Zod schema', { tag: '@smoke' }, async ({ request }) => {
    const response = await request.get('/api/productsList');
    expect(response.status()).toBe(200);

    const body = await response.json();
    const parsed = productsListResponseSchema.parse(body);
    expect(parsed.products.length).toBeGreaterThan(0);
  });

  test('TC-12: POST /api/productsList returns responseCode 405', { tag: '@regression' }, async ({ request }) => {
    const response = await request.post('/api/productsList');
    // Known SUT quirk: Automation Exercise returns HTTP 200 with error code in JSON body
    expect(response.status()).toBe(200);

    const body = apiMessageResponseSchema.parse(await response.json());
    expect(body.responseCode).toBe(405);
    expect(body.message).toBe('This request method is not supported.');
  });

  test('TC-13: GET /api/brandsList returns 200 and matches Zod schema', { tag: '@smoke' }, async ({ request }) => {
    const response = await request.get('/api/brandsList');
    expect(response.status()).toBe(200);

    const body = await response.json();
    const parsed = brandsListResponseSchema.parse(body);
    expect(parsed.brands.length).toBeGreaterThan(0);
  });

  test('TC-14: PUT /api/brandsList returns responseCode 405', { tag: '@regression' }, async ({ request }) => {
    const response = await request.put('/api/brandsList');
    // Known SUT quirk: HTTP 200 wrapping JSON responseCode 405
    expect(response.status()).toBe(200);

    const body = apiMessageResponseSchema.parse(await response.json());
    expect(body.responseCode).toBe(405);
    expect(body.message).toBe('This request method is not supported.');
  });

  test('TC-15: POST /api/searchProduct with valid term returns matching items', { tag: '@smoke' }, async ({ request }) => {
    const response = await request.post('/api/searchProduct', {
      form: { search_product: 'top' },
    });
    expect(response.status()).toBe(200);

    const parsed = productsListResponseSchema.parse(await response.json());
    expect(parsed.products.length).toBeGreaterThan(0);
  });

  test('TC-16: POST /api/searchProduct with no-match term returns empty array', { tag: '@regression' }, async ({ request }) => {
    const response = await request.post('/api/searchProduct', {
      form: { search_product: 'zzzxxyy_no_product_999' },
    });
    expect(response.status()).toBe(200);

    const parsed = productsListResponseSchema.parse(await response.json());
    expect(parsed.products).toHaveLength(0);
  });

  test('TC-17: POST /api/searchProduct without search_product param returns 400', { tag: '@regression' }, async ({ request }) => {
    const response = await request.post('/api/searchProduct');
    // Known SUT quirk: HTTP 200 wrapping JSON responseCode 400
    expect(response.status()).toBe(200);

    const body = apiMessageResponseSchema.parse(await response.json());
    expect(body.responseCode).toBe(400);
    expect(body.message).toContain('search_product');
  });
});
