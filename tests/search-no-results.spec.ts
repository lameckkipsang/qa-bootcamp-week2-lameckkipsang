import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';

// A term that should never match a product in the Toolshop catalogue
const NO_MATCH_TERM = 'zzzzxyz';

test('Search with no matching products shows a no-results message', async ({ page }) => {
  const homePage = new HomePage(page);

  await homePage.goto();
  await homePage.searchFor(NO_MATCH_TERM);

  // Web-first assertion: waits for the page to update, so the count check below isn't premature
  await expect(homePage.noResultsLocator).toContainText(/no products found/i);

  // Reuses the existing page object method instead of a second locator
  expect(await homePage.getProductNames()).toHaveLength(0);
});