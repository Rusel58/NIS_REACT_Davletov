import { useCallback, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { LoginForm, useLoginMutation } from '@/features/auth';
import styles from './LoginPage.module.css';

export default function LoginPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();
  const [login, { isLoading }] = useLoginMutation();
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const from = (location.state as { from?: { pathname: string } })?.from?.pathname ?? '/';

  const handleSubmit = useCallback(
    async (credentials: { username: string; password: string }) => {
      setErrorMessage(null);
      try {
        await login(credentials).unwrap();
        navigate(from, { replace: true });
      } catch (err) {
        const message =
          err && typeof err === 'object' && 'status' in err
            ? t('auth.errors.invalidCredentials')
            : t('auth.errors.network');
        setErrorMessage(message);
      }
    },
    [login, navigate, from, t]
  );

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <LoginForm
          onSubmit={handleSubmit}
          isLoading={isLoading}
          errorMessage={errorMessage}
        />
      </div>
    </div>
  );
}
