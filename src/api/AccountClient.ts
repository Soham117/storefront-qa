import { APIRequestContext, APIResponse } from '@playwright/test';
import { TestUser } from '../utils/test-data';

/**
 * Thin API client wrapping Automation Exercise account & auth endpoints.
 * Keeps URL paths and form-urlencoded details in one place so both API tests
 * and UI tests (for fast setup/cleanup) can reuse the same methods.
 */
export class AccountClient {
  constructor(private readonly request: APIRequestContext) {}

  async createAccount(user: TestUser): Promise<APIResponse> {
    return this.request.post('/api/createAccount', {
      form: { ...user },
    });
  }

  async verifyLogin(credentials: { email?: string; password?: string }): Promise<APIResponse> {
    return this.request.post('/api/verifyLogin', {
      form: credentials,
    });
  }

  async deleteVerifyLogin(): Promise<APIResponse> {
    return this.request.delete('/api/verifyLogin');
  }

  async updateAccount(user: TestUser): Promise<APIResponse> {
    return this.request.put('/api/updateAccount', {
      form: { ...user },
    });
  }

  async getUserDetailByEmail(email: string): Promise<APIResponse> {
    return this.request.get('/api/getUserDetailByEmail', {
      params: { email },
    });
  }

  async deleteAccount(email: string, password: string): Promise<APIResponse> {
    return this.request.delete('/api/deleteAccount', {
      form: { email, password },
    });
  }
}
