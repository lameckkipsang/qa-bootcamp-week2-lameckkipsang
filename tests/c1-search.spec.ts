import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';

test('C1 Search by name', async ({ page }) => {
  const homePage = new HomePage(page);

  await homePage.goto();
  await homePage.searchFor('pliers');

  // Wait for the search heading and at least one product card to appear
  await expect(homePage.searchCaption).toContainText(/pliers/i);
  await expect(homePage.productNames.first()).toBeVisible();

  // Retries until every product name contains pliers (case-insensitive)
  await expect(homePage.productNames.filter({ hasNotText: /pliers/i })).toHaveCount(0);
});