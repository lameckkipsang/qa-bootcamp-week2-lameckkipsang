# QA Bootcamp Week 2 Starter

This repository is an automated test suite for the Toolshop practice website. It contains Playwright UI tests and API tests written in TypeScript along with Page Object Models and a Gherkin feature file. It was built during Week 2 of the QA bootcamp to practise TypeScript and Playwright and API testing against the Toolshop REST API.

## What the Tests Cover

| Test file | Type | What it checks |
| --- | --- | --- |
| tests/home.spec.ts | UI | The home page loads with the expected title |
| tests/search.spec.ts | UI | Searching for pliers returns only products with pliers in the name |
| tests/login.spec.ts | UI | Invalid login credentials show the Invalid email or password error |
| tests/search-pom.spec.ts | UI | Product search through the HomePage page object |
| tests/products-api.spec.ts | API | GET /products returns status 200 and a non-empty product list |
| tests/cart-create-api.spec.ts | API | A cart is created and a product is added and the saved product ID and quantity are read back and the cart is deleted afterwards |
| tests/cart-not-found-api.spec.ts | API | A missing cart ID returns status 404 with the message Requested item not found |
| tests/c1-search.spec.ts | UI | Capstone C1: the search heading matches the query and a retrying check confirms every product title contains pliers |
| tests/c4-cart-api.spec.ts | API | Capstone C4: the full cart flow with cleanup in afterEach |
| tests/drill/flaky-save.spec.ts | UI | Flakiness drill: the Saved text is checked with a web-first assertion |
| tests/drill/flaky-save-unfixed.spec.ts | UI | Flakiness drill: the original flaky version kept for comparison and skipped unless RUN_UNFIXED is set |

## Prerequisites

Install these before you start:

- [Node.js](https://nodejs.org/) (the current LTS version)
- [Git](https://git-scm.com/)
- [VS Code](https://code.visualstudio.com/)

## Setup

After cloning the repository and opening the folder, run these three steps in order from a terminal:

1. Install the dependencies and the Chromium browser for Playwright:

   ```bash
   npm install && npx playwright install chromium
   ```

2. Copy .env.example to .env:

   ```bash
   cp .env.example .env
   ```

   The .env file already contains the Toolshop website URL (TOOLSHOP_URL) and the Toolshop API URL (TOOLSHOP_API_URL). Only change them if your trainer gives you different URLs.

3. Run the full Playwright UI and API test suite:

   ```bash
   npm test
   ```

> **Warning:** never commit .env. It holds your own settings and later in the course your secrets such as keys or tokens or passwords. It is listed in .gitignore so Git ignores it. Do not remove it from there.

## Folders

| Folder | What it is for |
| --- | --- |
| features/ | Gherkin feature specification (cart.feature) |
| pages/ | Page Object Model classes (HomePage.ts) |
| src/ | TypeScript fundamentals exercises (ts-basics/) and profile-validator.ts |
| tests/ | Playwright UI and API tests for Toolshop |
| scripts/ | Helper scripts. check.ts checks your setup and is run by npm run check |

## Scripts

- npm test: runs all Playwright UI and API tests in tests/
- npm run check: checks your .env and that you can reach the Toolshop API

## Week 2 Day 6: TypeScript Basics and Profile Validator

- **src/ts-basics/**: TypeScript fundamentals practice covering basic types (index.ts) and tuples (tuples.ts) and typed functions (functions.ts) and object type aliases (objects.ts) and union types (uniontypes.ts).
- **src/profile-validator.ts**: Validates nested user notification settings using optional properties and optional chaining and nullish coalescing so missing fields safely default to false without runtime errors.
- **How to run Day 6 files:** Run the command below from the project root. Any file in src/ts-basics/ runs the same way.

```bash
npx tsx src/profile-validator.ts
```

## Week 2 Day 7: Playwright UI Tests

- **tests/home.spec.ts**: Verifies the Toolshop home page loads with the expected title (Practice Software Testing - Toolshop - v5.0).
- **tests/search.spec.ts**: Searches for pliers and verifies all returned products include pliers in their name.
- **tests/login.spec.ts**: Submits invalid login credentials and verifies the Invalid email or password error message is displayed.

## Week 2 Day 8: Page Object Model and Feature File and Products API

- **pages/HomePage.ts and tests/search-pom.spec.ts**: Encapsulates home page search locators and actions into a Page Object Model and verifies product search results.
- **tests/products-api.spec.ts**: Sends a GET /products request and verifies HTTP 200 and a non-empty product list.
- **features/cart.feature**: Gherkin scenarios describing the Toolshop shopping cart flow.

## Week 2 Day 9: Cart API Tests with Cleanup

- **tests/cart-create-api.spec.ts**: Dynamically fetches a product and creates a cart and adds the product and checks the response fields and deletes the cart in test.afterEach.
- **tests/cart-not-found-api.spec.ts**: Requests a non-existent cart ID and checks for a 404 status and the Requested item not found message.

## Notes

- **Cucumber-js (Optional):** Step definitions for features/cart.feature were left out to prioritize full Playwright UI and API suite stability and trace verification.

## Week 2 Capstone: Search UI and Cart API and Flakiness Drill

- **tests/c1-search.spec.ts**: Capstone Case C1 UI test using pages/HomePage.ts to search for pliers and verify the search heading and confirm with a retrying assertion that every returned product title contains the query.
- **tests/c4-cart-api.spec.ts**: Capstone Case C4 API test that fetches a live product from GET /products and creates a cart with POST /carts and adds the item with POST /carts/{id} and verifies the saved product ID and quantity via GET /carts/{id} and cleans up with DELETE /carts/{id} in test.afterEach.
- **tests/drill/flaky-save.spec.ts and tests/drill/index.html**: Flakiness drill page and stabilized Playwright test using web-first toHaveText assertions instead of fixed waits. Run it with the command below.
- **tests/drill/flaky-save-unfixed.spec.ts**: The original flaky version with a fixed wait and a one-time read. It is skipped in npm test and runs only when RUN_UNFIXED is set. The drill page links to both versions.

```bash
npx playwright test tests/drill/flaky-save.spec.ts --repeat-each=20
```

To run the unfixed version on Windows PowerShell use the command below.

```powershell
$env:RUN_UNFIXED=1; npx playwright test tests/drill/flaky-save-unfixed.spec.ts --repeat-each=20
```