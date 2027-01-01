import { beforeEach, expect, test } from 'vitest';
import { changeFontScale, readFontScale } from './fontScale';

beforeEach(() => localStorage.clear());

test('starts at the normal size', () => {
  expect(readFontScale()).toBe(1);
});

test('applies and remembers the chosen size', () => {
  changeFontScale(1.3);
  expect(document.documentElement.style.getPropertyValue('--font-scale')).toBe('1.3');
  expect(readFontScale()).toBe(1.3);
});

test.each(['', '0', '9', 'big'])('ignores the unknown saved value "%s"', (value) => {
  localStorage.setItem('aprender-matematicas:font-scale', value);
  expect(readFontScale()).toBe(1);
});
