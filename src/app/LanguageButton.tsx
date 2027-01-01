import { useTranslation } from 'react-i18next';
import { saveLanguage } from '../i18n/language';
import styles from './LanguageButton.module.css';

// Written in the other language, so that whoever needs it can read it.
export function LanguageButton() {
  const { t, i18n } = useTranslation();
  const other = i18n.language === 'es' ? 'en' : 'es';

  function switchLanguage() {
    saveLanguage(other);
    void i18n.changeLanguage(other);
  }

  return (
    <button
      type="button"
      className={styles.button}
      lang={other}
      aria-label={t('language.switchToOther')}
      onClick={switchLanguage}
    >
      {t('language.other')}
    </button>
  );
}
