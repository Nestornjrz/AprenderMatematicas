import { readPreference, savePreference } from '../lib/storage';

// Multiplies the base size (18px), so the smallest option is already comfortable to read.
export const fontScales = [1, 1.15, 1.3, 1.5] as const;
export type FontScale = (typeof fontScales)[number];

export function readFontScale(): FontScale {
  const saved = Number(readPreference('font-scale'));
  return fontScales.find((scale) => scale === saved) ?? 1;
}

export function applyFontScale(scale: FontScale): void {
  document.documentElement.style.setProperty('--font-scale', String(scale));
}

export function changeFontScale(scale: FontScale): void {
  savePreference('font-scale', String(scale));
  applyFontScale(scale);
}
