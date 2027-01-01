import { Outlet } from 'react-router';
import { LanguageButton } from './LanguageButton';
import styles from './Layout.module.css';

export function Layout() {
  return (
    <>
      <header className={styles.header}>
        <LanguageButton />
      </header>
      <Outlet />
    </>
  );
}
