import { expect, test } from 'vitest';
import css from './index.css?raw';

// The first block of colours is the light theme; the second, inside the media query, the dark one.
const [lightCss = '', darkCss = ''] = css.split('@media (prefers-color-scheme: dark)');

function readColors(source: string): Map<string, string> {
  return new Map(
    [...source.matchAll(/--([\w-]+): (#[0-9a-f]{6});/g)].map(([, name = '', hex = '']) => [
      name,
      hex,
    ]),
  );
}

// WCAG 2 relative luminance and contrast ratio.
function luminance(hex: string): number {
  const [r = 0, g = 0, b = 0] = [1, 3, 5].map((start) => {
    const value = parseInt(hex.slice(start, start + 2), 16) / 255;
    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a: string, b: string): number {
  const [x, y] = [luminance(a), luminance(b)];
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
}

const text = 4.5;
const largeTextOrBorder = 3;
const pairs: [foreground: string, background: string, minimum: number][] = [
  ...['sea', 'land', 'card'].flatMap((background): [string, string, number][] => [
    ['ink', background, text],
    ['soft', background, text],
  ]),
  ...['land', 'card'].flatMap((background): [string, string, number][] => [
    ['brown', background, text],
    ['magenta', background, text],
  ]),
  ['brown', 'sea', largeTextOrBorder],
  ['magenta', 'sea', largeTextOrBorder],
  ['on-magenta', 'magenta', text],
  ['land', 'ink', text],
];

test('the contrast formula gives the known value for black on white', () => {
  expect(contrast('#000000', '#ffffff')).toBeCloseTo(21);
});

test('both themes define the same colours', () => {
  const names = [...readColors(lightCss).keys()];
  expect(names).toHaveLength(9);
  expect([...readColors(darkCss).keys()]).toEqual(names);
});

for (const [theme, source] of [
  ['light', lightCss],
  ['dark', darkCss],
] as const) {
  test.each(pairs)(`${theme} theme: %s on %s is at least %d`, (foreground, background, minimum) => {
    const colors = readColors(source);
    const ratio = contrast(colors.get(foreground) ?? '', colors.get(background) ?? '');
    expect(ratio).toBeGreaterThanOrEqual(minimum);
  });
}
