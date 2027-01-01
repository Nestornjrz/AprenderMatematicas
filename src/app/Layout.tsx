import { useTranslation } from 'react-i18next';
import { Link, NavLink, Outlet } from 'react-router';
import { LanguageButton } from './LanguageButton';
import styles from './Layout.module.css';

export function Layout() {
  const { t } = useTranslation();
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <Link to="/" className={styles.brand}>
          {t('app.title')}
        </Link>
        <div className={styles.actions}>
          <NavLink to="/settings" className={styles.link}>
            {t('settings.title')}
          </NavLink>
          <LanguageButton />
        </div>
      </header>
      <Outlet />
    </div>
  );
}
