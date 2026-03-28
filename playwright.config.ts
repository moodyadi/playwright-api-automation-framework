import { defineConfig } from '@playwright/test';
import * as dotenv from 'dotenv';

// Load environment-specific .env file
// e.g.  ENV=staging  →  loads .env.staging
const envFile = `.env.${process.env.ENV || 'local'}`;
dotenv.config({ path: envFile });
dotenv.config({ path: '.env' }); // fallback defaults

export default defineConfig({
  testDir: './tests',

  // Run test files in parallel (worker-level)
  fullyParallel: true,

  // Retry on CI only
  retries: process.env.CI ? 2 : 0,

  // 4 workers locally, 2 in CI to avoid rate-limiting
  workers: process.env.CI ? 2 : 4,

  // Fail fast in CI — stop after 5 failures
  maxFailures: process.env.CI ? 5 : undefined,

  // Reporters: HTML always, JUnit for CI pipelines
  reporter: [
    ['html',  { outputFolder: 'reports/html', open: 'never' }],
    ['junit', { outputFile:   'reports/junit/results.xml'   }],
    ['list'],
  ],

  use: {
    // All requests use this base URL; tests can use relative paths
    baseURL: process.env.BASE_URL || 'https://jsonplaceholder.typicode.com',

    // Attach request/response to every failed test
    trace: 'retain-on-failure',

    // Default headers applied to every API request
    extraHTTPHeaders: {
      'Accept':       'application/json',
      'Content-Type': 'application/json',
      'x-api-version': process.env.API_VERSION || 'v1',
    },

    // Global request timeout
    actionTimeout: Number(process.env.REQUEST_TIMEOUT) || 15_000,
  },

  // ── Named test suites ─────────────────────────────────────────────
  projects: [
    {
      name: 'smoke',
      testMatch: '**/smoke/**/*.spec.ts',
    },
    {
      name: 'regression',
      testMatch: '**/regression/**/*.spec.ts',
    },
    {
      name: 'contract',
      testMatch: '**/contract/**/*.spec.ts',
    },
    {
      name: 'security',
      testMatch: '**/security/**/*.spec.ts',
    },
  ],
});
