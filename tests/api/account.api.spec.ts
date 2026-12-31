import { test, expect } from '@playwright/test';
import { AccountClient } from '../../src/api/AccountClient';
import {
  apiMessageResponseSchema,
  userDetailResponseSchema,
} from '../../src/schemas/api.schemas';
import { buildUniqueUser } from '../../src/utils/test-data';

/**
 * Step 2B (Refactored version): Tests now read like plain checklists using
 * AccountClient, while URL paths & form encoding live in one place.
 */
test.describe('Account & Auth API (REQ-08)', () => {
  test('TC-18: POST /api/createAccount creates a new account (201)', { tag: '@smoke' }, async ({ request }) => {
    const accounts = new AccountClient(request);
    const user = buildUniqueUser();

    try {
      const response = await accounts.createAccount(user);
      expect(response.status()).toBe(200);

      const body = apiMessageResponseSchema.parse(await response.json());
      expect(body.responseCode).toBe(201);
      expect(body.message).toBe('User created!');
    } finally {
      await accounts.deleteAccount(user.email, user.password);
    }
  });

  test('TC-19: POST /api/createAccount with duplicate email returns 400', { tag: '@regression' }, async ({ request }) => {
    const accounts = new AccountClient(request);
    const user = buildUniqueUser();

    try {
      await accounts.createAccount(user);

      const duplicateRes = await accounts.createAccount(user);
      expect(duplicateRes.status()).toBe(200);

      const body = apiMessageResponseSchema.parse(await duplicateRes.json());
      expect(body.responseCode).toBe(400);
      expect(body.message).toBe('Email already exists!');
    } finally {
      await accounts.deleteAccount(user.email, user.password);
    }
  });

  test('TC-20: POST /api/verifyLogin with valid credentials returns 200', { tag: '@smoke' }, async ({ request }) => {
    const accounts = new AccountClient(request);
    const user = buildUniqueUser();

    try {
      await accounts.createAccount(user);

      const loginRes = await accounts.verifyLogin({ email: user.email, password: user.password });
      expect(loginRes.status()).toBe(200);

      const body = apiMessageResponseSchema.parse(await loginRes.json());
      expect(body.responseCode).toBe(200);
      expect(body.message).toBe('User exists!');
    } finally {
      await accounts.deleteAccount(user.email, user.password);
    }
  });

  test('TC-21: POST /api/verifyLogin with invalid credentials returns 404', { tag: '@regression' }, async ({ request }) => {
    const accounts = new AccountClient(request);

    const response = await accounts.verifyLogin({
      email: `nobody_${Date.now()}@example.com`,
      password: 'invalid',
    });
    expect(response.status()).toBe(200);

    const body = apiMessageResponseSchema.parse(await response.json());
    expect(body.responseCode).toBe(404);
    expect(body.message).toBe('User not found!');
  });

  test('TC-22: POST /api/verifyLogin missing email param returns 400', { tag: '@regression' }, async ({ request }) => {
    const accounts = new AccountClient(request);

    const response = await accounts.verifyLogin({ password: 'TestPassword123!' });
    expect(response.status()).toBe(200);

    const body = apiMessageResponseSchema.parse(await response.json());
    expect(body.responseCode).toBe(400);
    expect(body.message).toContain('email or password');
  });

  test('TC-23: DELETE /api/verifyLogin returns responseCode 405', { tag: '@regression' }, async ({ request }) => {
    const accounts = new AccountClient(request);

    const response = await accounts.deleteVerifyLogin();
    expect(response.status()).toBe(200);

    const body = apiMessageResponseSchema.parse(await response.json());
    expect(body.responseCode).toBe(405);
    expect(body.message).toBe('This request method is not supported.');
  });

  test('TC-24: PUT /api/updateAccount updates profile and GET confirms changes', { tag: '@regression' }, async ({ request }) => {
    const accounts = new AccountClient(request);
    const user = buildUniqueUser();

    try {
      await accounts.createAccount(user);

      const updateRes = await accounts.updateAccount({
        ...user,
        city: 'Pune',
        company: 'StorefrontQA Updated',
      });
      expect(updateRes.status()).toBe(200);
      expect(apiMessageResponseSchema.parse(await updateRes.json()).responseCode).toBe(200);

      const getRes = await accounts.getUserDetailByEmail(user.email);
      expect(getRes.status()).toBe(200);

      const detail = userDetailResponseSchema.parse(await getRes.json());
      expect(detail.user.city).toBe('Pune');
      expect(detail.user.company).toBe('StorefrontQA Updated');
    } finally {
      await accounts.deleteAccount(user.email, user.password);
    }
  });

  test('TC-25: DELETE /api/deleteAccount removes account and blocks subsequent login', { tag: '@smoke' }, async ({ request }) => {
    const accounts = new AccountClient(request);
    const user = buildUniqueUser();

    await accounts.createAccount(user);

    const deleteRes = await accounts.deleteAccount(user.email, user.password);
    expect(deleteRes.status()).toBe(200);
    const deleteBody = apiMessageResponseSchema.parse(await deleteRes.json());
    expect(deleteBody.responseCode).toBe(200);
    expect(deleteBody.message).toBe('Account deleted!');

    const loginAfterDelete = await accounts.verifyLogin({
      email: user.email,
      password: user.password,
    });
    const loginBody = apiMessageResponseSchema.parse(await loginAfterDelete.json());
    expect(loginBody.responseCode).toBe(404);
    expect(loginBody.message).toBe('User not found!');
  });
});
