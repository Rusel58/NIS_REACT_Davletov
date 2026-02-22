import { memo } from 'react';
import { useTranslation } from 'react-i18next';
import { useAppDispatch, useAppSelector } from '@/app/store';
import { selectTheme } from '../model/selectors';
import { setTheme } from '../model/settingsSlice';
import type { Theme } from '../model/settingsSlice';
import styles from './SettingsControls.module.css';

const THEMES: { value: Theme; labelKey: string }[] = [
  { value: 'light', labelKey: 'settings.themeLight' },
  { value: 'dark', labelKey: 'settings.themeDark' },
];

export const ThemeSwitcher = memo(function ThemeSwitcher() {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();
  const theme = useAppSelector(selectTheme);

  return (
    <div className={styles.group}>
      <label className={styles.label}>{t('settings.theme')}</label>
      <div className={styles.optionGroup}>
        {THEMES.map(({ value, labelKey }) => (
          <button
            key={value}
            type="button"
            className={`${styles.option} ${theme === value ? styles.active : ''}`}
            onClick={() => dispatch(setTheme(value))}
          >
            {t(labelKey)}
          </button>
        ))}
      </div>
    </div>
  );
});
