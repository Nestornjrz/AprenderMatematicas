import { readPreference, savePreference } from '../lib/storage';

export const languages = ['es', 'en'] as const;
export type Language = (typeof languages)[number];

export function isLanguage(value: unknown): value is Language {
  return languages.some((language) => language === value);
}

// First language of the browser that the app supports; English for everyone else.
export function detectLanguage(preferred: readonly string[]): Language {
  for (const tag of preferred) {
    const base = tag.toLowerCase().split('-')[0];
    if (isLanguage(base)) return base;
  }
  return 'en';
}

export function readSavedLanguage(): Language | null {
  const saved = readPreference('lang');
  return isLanguage(saved) ? saved : null;
}

export function saveLanguage(language: Language): void {
  savePreference('lang', language);
}
