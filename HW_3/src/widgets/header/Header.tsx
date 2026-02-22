import { memo } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import styles from './Header.module.css';

export const Header = memo(function Header() {
  const { t } = useTranslation();
  return (
    <header className={styles.header}>
      <Link to="/" className={styles.logo}>
        {t('nav.dashboard')}
      </Link>
    </header>
  );
});
