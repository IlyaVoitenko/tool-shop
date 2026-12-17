# Toolshop Test Automation

[![Playwright Tests](https://github.com/IlyaVoitenko/tool-shop/actions/workflows/playwright.yml/badge.svg)](https://github.com/IlyaVoitenko/tool-shop/actions/workflows/playwright.yml)

End-to-end test automation for [Practice Software Testing (Toolshop)](https://practicesoftwaretesting.com), a public demo web shop built for testing practice.

Built with Playwright and TypeScript.

## Tech stack

- Playwright Test
- TypeScript (strict mode)
- ESLint with `eslint-plugin-playwright` and `typescript-eslint`
- Prettier
- GitHub Actions

## What is covered

| Area            | Scenarios                                                       |
| --------------- | --------------------------------------------------------------- |
| Login           | valid credentials, wrong password, empty form, navigation links |
| Account lockout | account is locked after 3 failed login attempts                 |
| Registration    | successful registration, password rules (data-driven)           |

### Password rules

Each invalid password breaks exactly one rule, so a failing test points to a specific rule.

| Password   | Broken rule               |
| ---------- | ------------------------- |
| `Ab1@xyz`  | shorter than 8 characters |
| `ab1@xyzq` | no uppercase letter       |
| `AB1@XYZQ` | no lowercase letter       |
| `Abc@xyzq` | no number                 |
| `Abc1xyzq` | no special symbol         |

### Account lockout

The lock is checked before the password, based on previous failed attempts.

| Attempt | Password | Result                    |
| ------- | -------- | ------------------------- |
| 1       | wrong    | Invalid email or password |
| 2       | wrong    | Invalid email or password |
| 3       | wrong    | Invalid email or password |
| 4       | correct  | Account locked            |

## Project structure

```
pages/        Page Objects: locators and actions
fixtures/     Playwright fixtures that provide Page Objects to tests
test-data/    Test data builders
tests/ui/     UI tests
tests/api/    API tests (planned)
```

## Design decisions

- **Page Object Model with fixtures.** Tests receive ready page objects as arguments, so there is no setup code inside tests.
- **`data-test` attributes as locators.** They are stable and independent of styling. Where an element has no accessible name or test id, it is located through a neighbouring element.
- **Tests create their own data.** Each test registers a new user with a unique email (`randomUUID`). Tests do not depend on each other and can run in parallel.
- **Waiting for server responses, not for timeouts.** Actions that trigger a request wait for the response before the test continues.
- **Data-driven tests.** Rule-based checks are written as a table of inputs and one test body.

## Getting started

Requirements: Node.js 22 or newer.

```bash
git clone https://github.com/IlyaVoitenko/tool-shop.git
cd tool-shop
npm ci
npx playwright install chromium
cp .env.example .env
```

## Running tests

| Command                    | What it does                               |
| -------------------------- | ------------------------------------------ |
| `npm test`                 | run all tests                              |
| `npm run test:ui`          | run UI tests                               |
| `npx playwright test --ui` | open UI Mode                               |
| `npm run report`           | open the last HTML report                  |
| `npm run lint`             | run ESLint                                 |
| `npm run typecheck`        | run the TypeScript compiler without output |

## Continuous integration

Tests run in GitHub Actions on every push and pull request to `main`. The HTML report is uploaded as a build artifact. When a test fails, the page snapshot is printed to the job log.

## Known limitations

The account lockout test is skipped on CI. The demo site is protected by Cloudflare, which shows a bot verification page to GitHub-hosted runners after a registration followed by repeated logins. The test runs locally.

Planned fix: run the application in CI with Docker instead of using the public demo site.

## Roadmap

- API tests for the Toolshop REST API
- Shared authentication state (`storageState`)
- Product search, cart and checkout scenarios
- Accessibility checks
- Running the application in CI with Docker
