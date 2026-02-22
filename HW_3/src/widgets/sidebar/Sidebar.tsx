import { memo } from 'react';
import { NavLink } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import styles from './Sidebar.module.css';

const NAV_ITEMS = [
  { to: '/', labelKey: 'nav.dashboard', end: true },
  { to: '/products', labelKey: 'nav.products', end: false },
  { to: '/profile', labelKey: 'nav.profile', end: true },
  { to: '/settings', labelKey: 'nav.settings', end: true },
  { to: '/logout', labelKey: 'nav.logout', end: true },
];

export const Sidebar = memo(function Sidebar() {
  const { t } = useTranslation();
  return (
    <aside className={styles.sidebar}>
      <nav className={styles.nav} aria-label="Main">
        {NAV_ITEMS.map(({ to, labelKey, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) => `${styles.link} ${isActive ? styles.active : ''}`.trim()}
          >
            {t(labelKey)}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
});
