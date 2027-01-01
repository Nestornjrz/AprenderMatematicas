import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { changeFontScale, type FontScale, fontScales, readFontScale } from './fontScale';
import styles from './SettingsPage.module.css';

const labels = {
  1: 'settings.fontSize.normal',
  1.15: 'settings.fontSize.large',
  1.3: 'settings.fontSize.larger',
  1.5: 'settings.fontSize.largest',
} as const satisfies Record<FontScale, string>;

export function SettingsPage() {
  const { t } = useTranslation();
  const [selected, setSelected] = useState(readFontScale);

  function choose(scale: FontScale) {
    changeFontScale(scale);
    setSelected(scale);
  }

  return (
    <main>
      <h1>{t('settings.title')}</h1>
      <fieldset className={styles.group}>
        <legend>{t('settings.fontSize.title')}</legend>
        <div className={styles.options}>
          {fontScales.map((scale) => (
            <label key={scale} className={styles.option}>
              <input
                type="radio"
                name="font-scale"
                checked={scale === selected}
                onChange={() => choose(scale)}
              />
              {t(labels[scale])}
            </label>
          ))}
        </div>
        <p className={styles.sample}>{t('settings.fontSize.sample')}</p>
      </fieldset>
    </main>
  );
}
