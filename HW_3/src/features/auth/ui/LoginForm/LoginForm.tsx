import { memo, useCallback, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Button, Input } from '@/shared/ui';
import type { LoginFormProps } from './types';
import styles from './LoginForm.module.css';

export const LoginForm = memo(function LoginForm({
  onSubmit,
  isLoading,
  errorMessage,
}: LoginFormProps) {
  const { t } = useTranslation();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [touched, setTouched] = useState({ username: false, password: false });

  const usernameError = touched.username && !username.trim() ? t('auth.errors.required') : undefined;
  const passwordError = touched.password && !password ? t('auth.errors.required') : undefined;
  const isValid = username.trim().length > 0 && password.length > 0;

  const handleSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      setTouched({ username: true, password: true });
      if (!username.trim() || !password) return;
      onSubmit({ username: username.trim(), password });
    },
    [onSubmit, username, password]
  );

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <h1 className={styles.title}>{t('auth.loginTitle')}</h1>
      {errorMessage && (
        <div className={styles.apiError} role="alert">
          {errorMessage}
        </div>
      )}
      <Input
        label={t('auth.username')}
        type="text"
        autoComplete="username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        onBlur={() => setTouched((p) => ({ ...p, username: true }))}
        error={usernameError}
        disabled={isLoading}
        autoFocus
      />
      <Input
        label={t('auth.password')}
        type="password"
        autoComplete="current-password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        onBlur={() => setTouched((p) => ({ ...p, password: true }))}
        error={passwordError}
        disabled={isLoading}
      />
      <Button type="submit" fullWidth disabled={!isValid || isLoading}>
        {isLoading ? t('common.loading') : t('auth.submit')}
      </Button>
    </form>
  );
});
