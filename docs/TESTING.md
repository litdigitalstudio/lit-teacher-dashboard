# Testing

## 📔 Table of Contents

- [End-to-End Testing with Playwright](#end-to-end-testing-with-playwright)
- [Prerequisites](#prerequisites)
- [How to Run Playwright Tests](#how-to-run-playwright-tests)
- [Configuration](#configuration)

## End-to-End Testing with Playwright

Playwright is used for end-to-end (E2E) testing in this project. All Playwright tests are located in the `e2e/tests` folder.

## Prerequisites

Before you begin, ensure you have the following installed:

*   **Node.js (24+) & npm**: For running the end to end tests

You also need to run the project locally, see [Development process documentation](DEVELOPING.md) for details.

### How to Run Playwright Tests

1. **Install dependencies** (if not already):
   ```sh
   cd e2e
   npm install
   ```
2. **Run all tests:**
   ```sh
   npx playwright test
   ```
   This will execute all tests in the `e2e/tests` directory.

3. **View HTML report:**
   After running tests, view the report:
   ```sh
   npx playwright show-report
   ```

### Configuration
- Playwright configuration is in `e2e/playwright.config.ts`.

For more details, see [Playwright documentation](https://playwright.dev/docs/intro).