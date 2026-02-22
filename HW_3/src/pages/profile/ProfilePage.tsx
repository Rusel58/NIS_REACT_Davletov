import { useTranslation } from 'react-i18next';
import { useAppSelector } from '@/app/store';
import { selectAuthUser } from '@/features/auth';
import styles from './ProfilePage.module.css';

export default function ProfilePage() {
  const { t } = useTranslation();
  const user = useAppSelector(selectAuthUser);

  if (!user) {
    return null;
  }

  const fullName = [user.firstName, user.lastName].filter(Boolean).join(' ') || user.username;

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>{t('profile.title')}</h1>
      <div className={styles.card}>
        {user.image && (
          <img
            src={user.image}
            alt=""
            className={styles.avatar}
            width={80}
            height={80}
          />
        )}
        <dl className={styles.list}>
          <div>
            <dt>{t('profile.name')}</dt>
            <dd>{fullName}</dd>
          </div>
          <div>
            <dt>{t('profile.email')}</dt>
            <dd>{user.email}</dd>
          </div>
          <div>
            <dt>{t('profile.username')}</dt>
            <dd>{user.username}</dd>
          </div>
        </dl>
      </div>
    </div>
  );
}
