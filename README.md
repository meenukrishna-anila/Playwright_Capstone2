# Sauce Demo Playwright Automation Capstone

This project uses Playwright and TypeScript to test authentication and the shopping
checkout flow on [Sauce Demo](https://www.saucedemo.com/).

The test suite validates successful and failed login scenarios as well as checkout
information validation, order review totals, and order completion.

## Test Coverage

### Authentication

- Standard user can log in and reach the inventory page.
- Locked-out user receives the expected error.
- Submitting without a username is rejected.
- Submitting without a password is rejected.
- Invalid username/password combinations are rejected.

### Cart and Checkout

- Required first name, last name, and postal code fields are validated.
- Checkout review displays the selected item and shipping/payment details.
- Item total, tax, and final total are verified.
- Completing checkout shows the order confirmation and empties the cart.

The detailed login scenarios are documented in
[`specs/saucedemo-login.md`](specs/saucedemo-login.md). The cart and checkout
scenarios are documented in
[`specs/saucedemo-cart-checkout.md`](specs/saucedemo-cart-checkout.md).

## Project Structure

```text
.
|-- .github/agents/                 Playwright test agent definitions
|-- specs/                         Human-readable test plans
|-- src/
|   |-- fixtures/base.ts           Shared Playwright test and expect exports
|   `-- pages/                     Page Object Model classes
|       |-- BasePage.ts
|       |-- LoginPage.ts
|       `-- InventoryPage.ts
|-- tests/
|   |-- auth/
|   |   `-- standard-login.spec.ts
|   |-- checkout/
|   |   |-- required-information-validation.spec.ts
|   |   |-- checkout-overview.spec.ts
|   |   `-- complete-order.spec.ts
|   `-- data/users.json             Test credentials
|-- seed.spec.ts                    Seed Playwright test file
|-- package.json
`-- test-results/                   Playwright execution artifacts
```

## Technology

- Playwright Test
- TypeScript
- Node.js
- Page Object Model
- Role-based Playwright locators
- JSON test data

## Setup

From the project directory, install dependencies:

```powershell
npm install
npx playwright install
```

If Chromium was previously installed and is not available in the current
environment, install it explicitly:

```powershell
npx playwright install chromium
```

## Running the Tests

Run the complete test suite:

```powershell
npx playwright test
```

Run the login tests:

```powershell
npx playwright test tests/auth/standard-login.spec.ts
```

Run the checkout tests:

```powershell
npx playwright test tests/checkout
```

Run tests with an HTML report:

```powershell
npx playwright test --reporter=html
npx playwright show-report
```

Run tests with tags:

```powershell
npx playwright test --grep "@smoke"
npx playwright test --grep "@critical"
```

No custom `playwright.config.ts` is required for the current setup; Playwright uses
its default test directory, browser, and execution settings.

## How playwright-cli Was Used

The project used `playwright-cli` to explore the Sauce Demo application in a real
browser and turn observed user flows into maintainable Playwright tests.

Typical browser workflow:

1. Open a browser and navigate to the application.

   ```powershell
   playwright-cli open https://www.saucedemo.com/
   ```

2. Capture an accessibility snapshot of the page and identify interactive elements.

   ```powershell
   playwright-cli snapshot
   ```

3. Use page references to perform actions such as typing credentials and selecting
   Login.

   ```powershell
   playwright-cli type "standard_user"
   playwright-cli click e1
   ```

4. Record and inspect complete flows with the CLI recording tools.

   ```powershell
   playwright-cli recording-start
   playwright-cli recording-stop
   ```

5. Continue through inventory, cart, checkout information, overview, and confirmation
   screens while checking URL changes, visible text, alerts, totals, and cart state.

6. Use snapshots and locators to avoid brittle selectors and prefer user-facing
   Playwright locators such as `getByRole` and `getByText`.

The CLI browser exploration also produced `.playwright-cli/` session logs and snapshots
that were used while planning and generating tests. These sessions provide execution
evidence, while the final version-controlled coverage is maintained in `specs/`,
`tests/`, and `src/`.

## How the Playwright Test Agents Were Used

The repository includes three Playwright Test agents under
[`.github/agents/`](.github/agents/).

### Test Planner Agent

The `playwright-test-planner` agent explored the application, mapped primary user
journeys, and created comprehensive test plans. It was used to:

- Identify login success and error paths.
- Design cart and checkout scenarios.
- Define preconditions, step-by-step actions, and expected outcomes.
- Capture independent, repeatable scenarios.

Its output became the Markdown plans in [`specs/`](specs/).

### Test Generator Agent

The `playwright-test-generator` agent converted approved plan steps into Playwright
TypeScript tests. It was used to:

- Execute plan steps in the browser.
- Generate locators and assertions from real page behavior.
- Write tests against the existing seed and project structure.
- Create scenario comments and smoke/critical tags.

Generated coverage is represented in [`tests/auth/`](tests/auth/) and
[`tests/checkout/`](tests/checkout/). The shared
[`LoginPage`](src/pages/LoginPage.ts) and
[`InventoryPage`](src/pages/InventoryPage.ts) classes provide reusable page behavior.

### Test Healer Agent

The `playwright-test-healer` agent is configured for debugging and maintaining the
suite. Its workflow is to:

- Run the failing tests.
- Inspect Playwright errors and browser snapshots.
- Diagnose selector, timing, assertion, or test-data problems.
- Update the test code.
- Rerun focused tests and repeat until the suite passes.

Use this agent when the application changes, a locator stops matching, or a test fails
and needs systematic root-cause investigation.

## Test Conventions

- Import `test` and `expect` from `src/fixtures/base.ts`.
- Store reusable credentials in `tests/data/users.json`.
- Keep locators in page classes where practical.
- Use role-based locators instead of CSS or XPath selectors.
- Use exact text assertions only when the application text is stable.
- Tag important tests with `@smoke` and `@critical`.
- Use independent setup rather than sharing browser state between tests.

## Author

Playwright and AI Capstone Project
