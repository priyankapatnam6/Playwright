import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('npx playwright test --ui');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Playwright/);
});

test('get started link', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Click the get started link.
  await page.getByRole('link', { name: 'Get started' }).click();

  // Expects page to have a heading with the name of Installation.
  await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
});


test('check heading visibility', async ({ page }) => {
  await page.goto('https://example.com');

  const heading = page.locator('h1');
  await expect(heading).toBeVisible();

  console.log('Heading text:', await heading.textContent());
});

