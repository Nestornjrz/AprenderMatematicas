import { afterEach, expect, test, vi } from 'vitest';
import { detectLanguage, readSavedLanguage, saveLanguage } from './language';

afterEach(() => {
  vi.restoreAllMocks();
  localStorage.clear();
});

test.each([
  [['es-PY', 'en'], 'es'],
  [['en-GB', 'es'], 'en'],
  [['fr-FR', 'es-ES'], 'es'],
  [['fr-FR'], 'en'],
  [[], 'en'],
])('browser languages %j start the app in %s', (preferred, expected) => {
  expect(detectLanguage(preferred)).toBe(expected);
});

test('remembers the chosen language and ignores unknown values', () => {
  expect(readSavedLanguage()).toBeNull();
  saveLanguage('en');
  expect(readSavedLanguage()).toBe('en');
  localStorage.setItem('aprender-matematicas:lang', 'fr');
  expect(readSavedLanguage()).toBeNull();
});

test('keeps working when the browser blocks storage', () => {
  const blocked = () => {
    throw new DOMException('blocked', 'SecurityError');
  };
  vi.spyOn(Storage.prototype, 'getItem').mockImplementation(blocked);
  vi.spyOn(Storage.prototype, 'setItem').mockImplementation(blocked);
  expect(readSavedLanguage()).toBeNull();
  expect(() => saveLanguage('es')).not.toThrow();
});
