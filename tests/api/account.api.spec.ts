import { test, expect } from '@playwright/test';
import {
  apiMessageResponseSchema,
  userDetailResponseSchema,
} from '../../src/schemas/api.schemas';
import { buildUniqueUser } from '../../src/utils/test-data';

/**
 * Step 2A (Plain version): Every test calls request.post/get/put/delete directly.
 * Notice the repetition for createAccount & deleteAccount — in Step 2B we will
 * refactor this into src/api/AccountClient.ts so you can see why clients exist!
 */
test.describe('Account & Auth API (REQ-08)', () => {
  test('TC-18: POST /api/createAccount creates a new account (201)', { tag: '@smoke' }, async ({ request }) => {
    const user = buildUniqueUser();

    try {
      const response = await request.post('/api/createAccount', { form: { ...user } });
      expect(response.status()).toBe(200);

      const body = apiMessageResponseSchema.parse(await response.json());
      expect(body.responseCode).toBe(201);
      expect(body.message).toBe('User created!');
    } finally {
      await request.delete('/api/deleteAccount', {
        form: { email: user.email, password: user.password },
      });
    }
  });

  test('TC-19: POST /api/createAccount with duplicate email returns 400', { tag: '@regression' }, async ({ request }) => {
    const user = buildUniqueUser();

    try {
      await request.post('/api/createAccount', { form: { ...user } });

      const duplicateRes = await request.post('/api/createAccount', { form: { ...user } });
      expect(duplicateRes.status()).toBe(200);

      const body = apiMessageResponseSchema.parse(await duplicateRes.json());
      expect(body.responseCode).toBe(400);
      expect(body.message).toBe('Email already exists!');
    } finally {
      await request.delete('/api/deleteAccount', {
        form: { email: user.email, password: user.password },
      });
    }
  });

  test('TC-20: POST /api/verifyLogin with valid credentials returns 200', { tag: '@smoke' }, async ({ request }) => {
    const user = buildUniqueUser();

    try {
      await request.post('/api/createAccount', { form: { ...user } });

      const loginRes = await request.post('/api/verifyLogin', {
        form: { email: user.email, password: user.password },
      });
      expect(loginRes.status()).toBe(200);

      const body = apiMessageResponseSchema.parse(await loginRes.json());
      expect(body.responseCode).toBe(200);
      expect(body.message).toBe('User exists!');
    } finally {
      await request.delete('/api/deleteAccount', {
        form: { email: user.email, password: user.password },
      });
    }
  });

  test('TC-21: POST /api/verifyLogin with invalid credentials returns 404', { tag: '@regression' }, async ({ request }) => {
    const response = await request.post('/api/verifyLogin', {
      form: { email: `nobody_${Date.now()}@example.com`, password: 'invalid' },
    });
    expect(response.status()).toBe(200);

    const body = apiMessageResponseSchema.parse(await response.json());
    expect(body.responseCode).toBe(404);
    expect(body.message).toBe('User not found!');
  });

  test('TC-22: POST /api/verifyLogin missing email param returns 400', { tag: '@regression' }, async ({ request }) => {
    const response = await request.post('/api/verifyLogin', {
      form: { password: 'TestPassword123!' },
    });
    expect(response.status()).toBe(200);

    const body = apiMessageResponseSchema.parse(await response.json());
    expect(body.responseCode).toBe(400);
    expect(body.message).toContain('email or password');
  });

  test('TC-23: DELETE /api/verifyLogin returns responseCode 405', { tag: '@regression' }, async ({ request }) => {
    const response = await request.delete('/api/verifyLogin');
    expect(response.status()).toBe(200);

    const body = apiMessageResponseSchema.parse(await response.json());
    expect(body.responseCode).toBe(405);
    expect(body.message).toBe('This request method is not supported.');
  });

  test('TC-24: PUT /api/updateAccount updates profile and GET confirms changes', { tag: '@regression' }, async ({ request }) => {
    const user = buildUniqueUser();

    try {
      await request.post('/api/createAccount', { form: { ...user } });

      const updatedUser = { ...user, city: 'Pune', company: 'StorefrontQA Updated' };
      const updateRes = await request.put('/api/updateAccount', { form: updatedUser });
      expect(updateRes.status()).toBe(200);
      const updateBody = apiMessageResponseSchema.parse(await updateRes.json());
      expect(updateBody.responseCode).toBe(200);

      const getRes = await request.get('/api/getUserDetailByEmail', {
        params: { email: user.email },
      });
      expect(getRes.status()).toBe(200);

      const detail = userDetailResponseSchema.parse(await getRes.json());
      expect(detail.user.city).toBe('Pune');
      expect(detail.user.company).toBe('StorefrontQA Updated');
    } finally {
      await request.delete('/api/deleteAccount', {
        form: { email: user.email, password: user.password },
      });
    }
  });

  test('TC-25: DELETE /api/deleteAccount removes account and blocks subsequent login', { tag: '@smoke' }, async ({ request }) => {
    const user = buildUniqueUser();

    await request.post('/api/createAccount', { form: { ...user } });

    const deleteRes = await request.delete('/api/deleteAccount', {
      form: { email: user.email, password: user.password },
    });
    expect(deleteRes.status()).toBe(200);
    const deleteBody = apiMessageResponseSchema.parse(await deleteRes.json());
    expect(deleteBody.responseCode).toBe(200);
    expect(deleteBody.message).toBe('Account deleted!');

    const loginAfterDelete = await request.post('/api/verifyLogin', {
      form: { email: user.email, password: user.password },
    });
    const loginBody = apiMessageResponseSchema.parse(await loginAfterDelete.json());
    expect(loginBody.responseCode).toBe(404);
    expect(loginBody.message).toBe('User not found!');
  });
});
