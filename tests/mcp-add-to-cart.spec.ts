import { expect, test } from '@playwright/test';
import { HomePage } from '../pages/HomePage';

test('adds the first hammer search result to the cart', async ({ page }) => {
  const homePage = new HomePage(page);

  await homePage.goto();
  await homePage.searchFor('hammer');
  await expect(homePage.resultsLocator).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Searched for: hammer' })).toBeVisible();

  const firstProduct = homePage.resultsLocator.locator('a').first();
  await expect(firstProduct).toBeVisible();
  const productName = (await firstProduct.locator('[data-test="product-name"]').innerText()).trim();
  await firstProduct.click();

  await expect(page.getByRole('heading', { level: 1, name: productName })).toBeVisible();

  // Read the price from the product page instead of hardcoding it
  const unitPriceLocator = page.locator('[data-test="unit-price"]');
  await expect(unitPriceLocator).toBeVisible();
  const productPagePrice = (await unitPriceLocator.innerText()).trim();

  await page.locator('[data-test="add-to-cart"]').click();
  await expect(page.getByRole('alert')).toHaveText('Product added to shopping cart.');

  await page.locator('[data-test="nav-cart"]').click();
  const cartRow = page.getByRole('row').filter({ hasText: productName });
  await expect(cartRow).toBeVisible();
  await expect(cartRow.getByRole('spinbutton')).toHaveValue('1');
  await expect(cartRow).toContainText(`$${productPagePrice}`);
});