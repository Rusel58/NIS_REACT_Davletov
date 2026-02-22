import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { Button } from '@/shared/ui';
import styles from './NotFoundPage.module.css';

export default function NotFoundPage() {
  const { t } = useTranslation();
  return (
    <div className={styles.page}>
      <h1 className={styles.title}>404</h1>
      <p className={styles.subtitle}>{t('errors.notFound')}</p>
      <p className={styles.description}>{t('errors.notFoundDescription')}</p>
      <Link to="/">
        <Button>{t('nav.dashboard')}</Button>
      </Link>
    </div>
  );
}
