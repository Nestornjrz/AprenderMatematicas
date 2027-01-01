import { expect, test } from '@playwright/test';
import en from '../src/locales/en.json' with { type: 'json' };
import es from '../src/locales/es.json' with { type: 'json' };

const sizes = es.settings.fontSize;

test.describe('text size', () => {
  test.use({ locale: 'es-PY' });

  test('the chosen size applies at once and is remembered', async ({ page }) => {
    const fontSize = () =>
      page.evaluate(() => parseFloat(getComputedStyle(document.body).fontSize));

    await page.goto('./');
    await page.getByRole('link', { name: es.settings.title }).click();
    await expect(page.getByRole('radio', { name: sizes.normal })).toBeChecked();
    expect(await fontSize()).toBe(18);

    await page.getByRole('radio', { name: sizes.largest }).check();
    expect(await fontSize()).toBe(27);

    await page.getByRole('button', { name: es.language.switchToOther }).click();
    await expect(page.getByRole('radio', { name: en.settings.fontSize.largest })).toBeChecked();

    await page.reload();
    await expect(page.getByRole('radio', { name: en.settings.fontSize.largest })).toBeChecked();
    expect(await fontSize()).toBe(27);
  });

  test('the size can be chosen with the keyboard', async ({ page }) => {
    await page.goto('./#/settings');
    await page.getByRole('radio', { name: sizes.normal }).focus();
    await page.keyboard.press('ArrowRight');
    await expect(page.getByRole('radio', { name: sizes.large, exact: true })).toBeChecked();
  });
});

// Every page, in both languages and from the smallest to the largest text.
for (const [locale, route, scale] of ['es-PY', 'en-US'].flatMap((locale) =>
  ['', '#/settings'].flatMap((route) =>
    ['1', '1.5'].map((scale) => [locale, route, scale] as const),
  ),
)) {
  test.describe(`${locale}, page "${route}", text x${scale}`, () => {
    test.use({ locale });

    test('fits every width and is easy to touch', async ({ page }) => {
      await page.addInitScript((value) => {
        localStorage.setItem('aprender-matematicas:font-scale', value);
      }, scale);
      await page.goto(`./${route}`);
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible();

      for (const width of [360, 400, 768, 1280]) {
        await page.setViewportSize({ width, height: 800 });
        const layout = await page.evaluate(() => ({
          overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
          smallText: [...document.querySelectorAll('body *')]
            .filter((element) => parseFloat(getComputedStyle(element).fontSize) < 18)
            .map((element) => element.outerHTML),
          smallTargets: [...document.querySelectorAll('a, button, label')]
            .filter((element) => {
              const { width, height } = element.getBoundingClientRect();
              return width < 44 || height < 44;
            })
            .map((element) => element.outerHTML),
        }));
        expect(layout, `at ${width}px`).toEqual({ overflow: 0, smallText: [], smallTargets: [] });
      }
    });
  });
}

test('the font is part of the app and nothing is requested from other sites', async ({ page }) => {
  const hosts = new Set<string>();
  page.on('request', (request) => hosts.add(new URL(request.url()).host));
  await page.goto('./', { waitUntil: 'networkidle' });
  expect([...hosts]).toEqual(['localhost:4173']);
  const loadedFonts = await page.evaluate(() =>
    [...document.fonts].filter((font) => font.status === 'loaded').map((font) => font.family),
  );
  expect(loadedFonts.join()).toContain('Overpass Variable');
});
