import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';

test('Search with no matching products shows a no-results message', async ({ page }) => {
  const homePage = new HomePage(page);

  await homePage.goto();
  await homePage.searchFor('zzzzxyz');

  await expect(homePage.noResultsLocator).toBeVisible();
  await expect(homePage.noResultsLocator).toContainText(/no products found/i);
  await expect(homePage.productCardsLocator).toHaveCount(0);
});