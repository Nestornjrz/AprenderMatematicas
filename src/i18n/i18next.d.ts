import 'i18next';
import type es from '../locales/es.json';

// Makes TypeScript reject translation keys that do not exist.
declare module 'i18next' {
  interface CustomTypeOptions {
    resources: { translation: typeof es };
  }
}
