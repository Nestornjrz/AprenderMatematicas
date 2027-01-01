import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import en from '../locales/en.json';
import es from '../locales/es.json';
import { detectLanguage, languages, readSavedLanguage } from './language';

// Keeps the page title and the language announced to screen readers in step with the app.
i18n.on('languageChanged', (language) => {
  document.documentElement.lang = language;
  document.title = i18n.t('app.title');
});

// Both languages are bundled, so the first render already has its text and works offline.
void i18n.use(initReactI18next).init({
  resources: { es: { translation: es }, en: { translation: en } },
  lng: readSavedLanguage() ?? detectLanguage(navigator.languages),
  supportedLngs: languages,
  fallbackLng: false,
  initAsync: false,
  interpolation: { escapeValue: false }, // React already escapes.
});

export default i18n;
