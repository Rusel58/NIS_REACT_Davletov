import { useEffect, type ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { useAppSelector } from '../store';
import { selectTheme, selectLanguage } from '@/features/settings';

export function ThemeProvider({ children }: { children: ReactNode }) {
  const theme = useAppSelector(selectTheme);
  const language = useAppSelector(selectLanguage);
  const { i18n } = useTranslation();

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    if (i18n.language !== language) {
      i18n.changeLanguage(language);
    }
  }, [language, i18n]);

  return <>{children}</>;
}
