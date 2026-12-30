import { expect, test } from '@playwright/test';

test('opens under the GitHub Pages base path', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));

  await page.goto('./');

  await expect(page.getByRole('heading', { level: 1 })).toHaveCount(2);
  expect(new URL(page.url()).pathname).toBe('/AprenderMatematicas/');
  expect(errors).toEqual([]);
});

test('an unknown internal link leads to the home page', async ({ page }) => {
  await page.goto('./#/no-such-page');

  await expect(page).toHaveURL(/\/AprenderMatematicas\/#\/$/);
  await expect(page.getByRole('heading', { level: 1 })).toHaveCount(2);
});

test('text is at least 18px and never overflows sideways', async ({ page }) => {
  await page.goto('./');
  await expect(page.getByRole('heading', { level: 1 })).toHaveCount(2);

  const layout = await page.evaluate(() => ({
    fontSize: parseFloat(getComputedStyle(document.body).fontSize),
    overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
  }));
  expect(layout.fontSize).toBeGreaterThanOrEqual(18);
  expect(layout.overflow).toBe(0);
});
