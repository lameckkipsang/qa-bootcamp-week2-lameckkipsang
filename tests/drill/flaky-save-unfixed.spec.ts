import { test, expect } from '@playwright/test';
import path from 'path';
import { pathToFileURL } from 'url';

test('Flakiness drill - save message', async ({ page }) => {
  const fileUrl = pathToFileURL(path.join(__dirname, 'index.html')).href;

  await page.goto(fileUrl);
  await page.locator('#save').click();

  // Fixed wait of 500ms (fails whenever the random delay takes longer than 500ms)
  await page.waitForTimeout(500);

  // Plain one-time check that does not retry
  const statusText = await page.locator('#status').textContent();
  expect(statusText).toBe('Saved');
});