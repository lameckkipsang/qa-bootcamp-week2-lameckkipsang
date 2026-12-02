import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';

test('home page has navigation and products', async ({ page }) => {
  const homePage = new HomePage(page);

  await homePage.goto();
  await expect(page).toHaveTitle(/Practice Software Testing/);
  await expect(page.getByRole('navigation')).toBeVisible();
  await expect(page.locator('[data-test="product-name"]').first()).toBeVisible();
  await expect(page.locator('[data-test="product-name"]')).not.toHaveCount(0);
});