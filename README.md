# Playwright API Automation Framework

Production-grade API test automation framework built with Playwright and TypeScript.

## Stack

| Layer            | Technology                          |
|------------------|-------------------------------------|
| Test Runner      | Playwright Test                     |
| Language         | TypeScript                          |
| Target API       | JSONPlaceholder (swap for real API) |
| CI/CD            | GitHub Actions                      |
| Reporting        | HTML + JUnit XML                    |

## Project Structure

```
playwright-api-framework/
├── .github/workflows/          # CI/CD pipeline definitions
│   ├── api-tests.yml           # PR + push trigger
│   └── scheduled-tests.yml    # Nightly regression
├── config/
│   ├── environments.ts         # All env config in one place
│   └── constants.ts            # HTTP status codes, tags, timeouts
├── src/
│   ├── api/
│   │   ├── clients/            # Typed API clients (one per resource)
│   │   └── models/             # TypeScript interfaces for API resources
│   ├── fixtures/               # Playwright fixtures (inject API clients)
│   ├── helpers/                # AssertHelper, SchemaValidator, DataGenerator
│   └── utils/                  # Logger
├── tests/
│   ├── smoke/                  # Fast health checks (run after every deploy)
│   ├── regression/             # Full CRUD + negative testing
│   ├── contract/               # Schema / contract validation
│   └── security/               # Auth, injection, sensitive data checks
├── test-data/                  # JSON data files for data-driven tests
├── playwright.config.ts
└── package.json
```

## Setup

```bash
npm install
npx playwright install chromium
cp .env.example .env.local    # add your values
```

## Running Tests

```bash
# All tests
npm test

# By suite
npm run test:smoke
npm run test:regression
npm run test:contract
npm run test:security

# By environment
ENV=staging npm test

# View HTML report
npm run report
```

## CI/CD

- Every **push** and **PR** to `main`/`develop` runs the full pipeline
- **Smoke** → **Regression + Contract + Security** (in parallel) → **Publish Report**
- Nightly scheduled run at 1:00 AM IST catches environment drift
- Reports published to GitHub Pages on merge to main

## Design Decisions

- **API Client Pattern**: tests never call `request.get()` directly — they use typed client methods. If an endpoint path changes, one edit fixes all tests.
- **Custom Fixtures**: `test` is imported from `src/fixtures/index.ts`, not `@playwright/test`. Every test gets fully-configured clients injected automatically.
- **Schema Validation**: contract tests verify response structure — catches breaking API changes before production.
- **Data Generator**: all test data is dynamically generated with timestamps to avoid conflicts in parallel runs.
- **Environment Config**: all env values flow through `config/environments.ts` — tests never read `process.env` directly.
