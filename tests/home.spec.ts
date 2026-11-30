import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';

const BASE_URL = process.env.BASE_URL || 'https://practicesoftwaretesting.com';

test('home page loads with expected title and visible main sections', async ({ page }) => {
  const homePage = new HomePage(page);
  await homePage.goto(BASE_URL);
  await expect(page).toHaveTitle(/Practice Software Testing/);
  await expect(homePage.navBarLocator).toBeVisible();
  await expect(homePage.productListLocator).toBeVisible();
});