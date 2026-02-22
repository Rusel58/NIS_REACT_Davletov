import { memo } from 'react';
import { useTranslation } from 'react-i18next';
import { useAppDispatch, useAppSelector } from '@/app/store';
import { selectProductsPageSize } from '../model/selectors';
import { setProductsPageSize } from '../model/settingsSlice';
import styles from './SettingsControls.module.css';

const SIZES = [6, 12, 18, 24, 30];

export const PageSizeSetting = memo(function PageSizeSetting() {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();
  const pageSize = useAppSelector(selectProductsPageSize);

  return (
    <div className={styles.group}>
      <label className={styles.label}>{t('settings.pageSize')}</label>
      <div className={styles.optionGroup}>
        {SIZES.map((size) => (
          <button
            key={size}
            type="button"
            className={`${styles.option} ${pageSize === size ? styles.active : ''}`}
            onClick={() => dispatch(setProductsPageSize(size))}
          >
            {size}
          </button>
        ))}
      </div>
    </div>
  );
});
