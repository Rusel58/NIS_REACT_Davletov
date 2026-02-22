import { useTranslation } from 'react-i18next';
import { ThemeSwitcher, LanguageSwitcher, PageSizeSetting } from '@/features/settings';
import styles from './SettingsPage.module.css';

export default function SettingsPage() {
  const { t } = useTranslation();
  return (
    <div className={styles.page}>
      <h1 className={styles.title}>{t('settings.title')}</h1>
      <div className={styles.card}>
        <ThemeSwitcher />
        <LanguageSwitcher />
        <PageSizeSetting />
      </div>
    </div>
  );
}
