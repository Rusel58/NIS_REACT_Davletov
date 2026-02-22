import { memo, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useAppDispatch, useAppSelector } from '@/app/store';
import { selectLanguage } from '../model/selectors';
import { setLanguage } from '../model/settingsSlice';
import type { Language } from '../model/settingsSlice';
import styles from './SettingsControls.module.css';

const LANGUAGES: { value: Language; label: string }[] = [
  { value: 'en', label: 'English' },
  { value: 'ru', label: 'Русский' },
];

export const LanguageSwitcher = memo(function LanguageSwitcher() {
  const { t, i18n } = useTranslation();
  const dispatch = useAppDispatch();
  const language = useAppSelector(selectLanguage);

  useEffect(() => {
    if (i18n.language !== language) {
      i18n.changeLanguage(language);
    }
  }, [language, i18n]);

  const handleChange = (value: Language) => {
    dispatch(setLanguage(value));
    i18n.changeLanguage(value);
  };

  return (
    <div className={styles.group}>
      <label className={styles.label}>{t('settings.language')}</label>
      <div className={styles.optionGroup}>
        {LANGUAGES.map(({ value, label }) => (
          <button
            key={value}
            type="button"
            className={`${styles.option} ${language === value ? styles.active : ''}`}
            onClick={() => handleChange(value)}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
});
