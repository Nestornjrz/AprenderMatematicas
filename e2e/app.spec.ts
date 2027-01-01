import { expect, test } from '@playwright/test';
import en from '../src/locales/en.json' with { type: 'json' };
import es from '../src/locales/es.json' with { type: 'json' };

test.use({ locale: 'es-PY' });

test('opens under the GitHub Pages base path', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));

  await page.goto('./');

  await expect(page.getByRole('heading', { level: 1 })).toHaveText(es.app.title);
  expect(new URL(page.url()).pathname).toBe('/AprenderMatematicas/');
  expect(errors).toEqual([]);
});

test('an unknown internal link leads to the home page', async ({ page }) => {
  await page.goto('./#/no-such-page');

  await expect(page).toHaveURL(/\/AprenderMatematicas\/#\/$/);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(es.app.title);
});

test('one click changes the language without reloading, and it is remembered', async ({ page }) => {
  await page.goto('./');
  const heading = page.getByRole('heading', { level: 1 });
  await expect(heading).toHaveText(es.app.title);
  const url = page.url();
  // A reload would lose this mark.
  await page.evaluate(() => document.body.setAttribute('data-same-page', ''));

  await page.getByRole('button', { name: es.language.switchToOther }).click();

  await expect(heading).toHaveText(en.app.title);
  await expect(page.getByText(en.app.tagline)).toBeVisible();
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page).toHaveTitle(en.app.title);
  await expect(page.locator('body')).toHaveAttribute('data-same-page');
  expect(page.url()).toBe(url);

  await page.reload();
  await expect(heading).toHaveText(en.app.title);
});

test('the language button works with the keyboard', async ({ page }) => {
  await page.goto('./');
  await page.keyboard.press('Tab');
  await expect(page.getByRole('button', { name: es.language.switchToOther })).toBeFocused();

  await page.keyboard.press('Enter');

  await expect(page.getByRole('heading', { level: 1 })).toHaveText(en.app.title);
  await expect(page.getByRole('button', { name: en.language.switchToOther })).toBeFocused();
});

test.describe('with a browser in English', () => {
  test.use({ locale: 'en-US' });

  test('the first visit is in English', async ({ page }) => {
    await page.goto('./');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(en.app.title);
  });
});

for (const [locale, text] of [
  ['es-PY', es],
  ['en-US', en],
] as const) {
  test.describe(`layout in ${locale}`, () => {
    test.use({ locale });

    test('text is at least 18px, nothing overflows and the button is easy to touch', async ({
      page,
    }) => {
      await page.goto('./');
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(text.app.title);

      const layout = await page.evaluate(() => ({
        fontSize: parseFloat(getComputedStyle(document.body).fontSize),
        overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
      }));
      expect(layout.fontSize).toBeGreaterThanOrEqual(18);
      expect(layout.overflow).toBe(0);

      const button = await page.getByRole('button').boundingBox();
      expect(button?.width).toBeGreaterThanOrEqual(44);
      expect(button?.height).toBeGreaterThanOrEqual(44);
    });
  });
}
