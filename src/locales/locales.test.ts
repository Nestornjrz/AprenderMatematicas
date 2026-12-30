import { expect, test } from 'vitest';
import en from './en.json';
import es from './es.json';

function keyPaths(value: unknown, prefix = ''): string[] {
  if (typeof value !== 'object' || value === null) return [prefix];
  return Object.entries(value).flatMap(([key, child]) => keyPaths(child, `${prefix}/${key}`));
}

test('Spanish and English define exactly the same keys', () => {
  expect(keyPaths(en).sort()).toEqual(keyPaths(es).sort());
});
