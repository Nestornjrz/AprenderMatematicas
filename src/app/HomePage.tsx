import en from '../locales/en.json';
import es from '../locales/es.json';
import styles from './HomePage.module.css';

// Shows both languages at once until the language switch exists (backlog H0-3).
const languages = [
  { lang: 'es', text: es },
  { lang: 'en', text: en },
];

export function HomePage() {
  return (
    <main className={styles.page}>
      {languages.map(({ lang, text }) => (
        <section key={lang} lang={lang}>
          <h1>{text.app.title}</h1>
          <p>{text.app.tagline}</p>
        </section>
      ))}
    </main>
  );
}
