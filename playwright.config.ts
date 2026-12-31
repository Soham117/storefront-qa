import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';

// Load variables from .env (if present). Falls back to defaults below.
dotenv.config();

const BASE_URL = process.env.BASE_URL || 'https://automationexercise.com';

export default defineConfig({
  // Base folder where Playwright looks for *.spec.ts test files
  testDir: './tests',

  // Max time a single test can run (30s) and a single expect() check can wait (10s)
  timeout: 30_000,
  expect: {
    timeout: 10_000,
  },

  // Run independent tests in parallel for speed
  fullyParallel: true,

  // Prevent accidentally committing test.only() to GitHub Actions
  forbidOnly: !!process.env.CI,

  // Local: 0 retries so real failures show up immediately.
  // CI: 2 retries to protect against brief public-site latency spikes.
  retries: process.env.CI ? 2 : 0,

  // Limit parallel workers on shared CI runners
  workers: process.env.CI ? 2 : undefined,

  // Terminal list output + interactive HTML report (does not auto-open browser)
  reporter: [['list'], ['html', { open: 'never' }]],

  // Shared defaults for all projects below
  use: {
    baseURL: BASE_URL,
    // Record detailed step-by-step trace only when a failed test retries
    trace: 'on-first-retry',
    // Save screenshot and video only when a test fails (keeps reports light)
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },

  // Chromium only for Phase 1–4 simplicity and fast execution.
  // Separate projects let us run each QA layer independently (e.g. npm run test:api).
  projects: [
    {
      name: 'api',
      testDir: './tests/api',
    },
    {
      name: 'ui',
      testDir: './tests/ui',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'a11y',
      testDir: './tests/quality',
      testMatch: '**/accessibility.spec.ts',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'visual',
      testDir: './tests/quality',
      testMatch: '**/visual.spec.ts',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});
