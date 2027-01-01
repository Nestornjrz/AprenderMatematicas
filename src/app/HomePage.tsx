import { useTranslation } from 'react-i18next';
import styles from './HomePage.module.css';

export function HomePage() {
  const { t } = useTranslation();
  return (
    <main>
      <h1>{t('home.title')}</h1>
      <p className={styles.intro}>{t('home.intro')}</p>
    </main>
  );
}
