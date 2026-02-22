import { useState, useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import { useSearchParams } from 'react-router-dom';
import { useGetProductsQuery } from '@/features/products/api/productsApi';
import { useAppSelector } from '@/app/store';
import { selectProductsPageSize } from '@/features/settings';
import { Button } from '@/shared/ui';
import { ProductCard } from '@/widgets/product-card';
import styles from './ProductsListPage.module.css';

export default function ProductsListPage() {
  const { t } = useTranslation();
  const [searchParams, setSearchParams] = useSearchParams();
  const pageSize = useAppSelector(selectProductsPageSize);

  const searchQuery = searchParams.get('q') ?? '';
  const page = Math.max(0, parseInt(searchParams.get('page') ?? '0', 10) || 0);
  const skip = page * pageSize;

  const [localSearch, setLocalSearch] = useState(searchQuery);

  const { data, isLoading, isError, refetch } = useGetProductsQuery(
    { limit: pageSize, skip, q: searchQuery || undefined },
    { skip: false }
  );

  const handleSearchSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      setSearchParams((p) => {
        const next = new URLSearchParams(p);
        next.set('q', localSearch.trim());
        next.set('page', '0');
        return next;
      });
    },
    [localSearch, setSearchParams]
  );

  const total = data?.total ?? 0;
  const products = data?.products ?? [];
  const hasMore = skip + products.length < total;
  const isEmpty = !isLoading && !isError && products.length === 0;

  const goToNext = useCallback(() => {
    setSearchParams((p) => {
      const next = new URLSearchParams(p);
      next.set('page', String(page + 1));
      return next;
    });
  }, [page, setSearchParams]);

  const goToPrev = useCallback(() => {
    if (page > 0) {
      setSearchParams((p) => {
        const next = new URLSearchParams(p);
        next.set('page', String(page - 1));
        return next;
      });
    }
  }, [page, setSearchParams]);

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>{t('products.title')}</h1>

      <form onSubmit={handleSearchSubmit} className={styles.searchForm}>
        <input
          type="search"
          className={styles.searchInput}
          placeholder={t('products.search')}
          value={localSearch}
          onChange={(e) => setLocalSearch(e.target.value)}
          aria-label={t('products.search')}
        />
        <Button type="submit">{t('products.search')}</Button>
      </form>

      {isLoading && (
        <div className={styles.placeholder} aria-busy="true">
          {t('common.loading')}
        </div>
      )}

      {isError && (
        <div className={styles.placeholder}>
          <p>{t('errors.generic')}</p>
          <Button onClick={() => refetch()}>{t('common.retry')}</Button>
        </div>
      )}

      {isEmpty && (
        <div className={styles.placeholder}>
          {searchQuery ? t('products.emptySearch') : t('products.empty')}
        </div>
      )}

      {!isLoading && !isError && products.length > 0 && (
        <>
          <ul className={styles.grid} role="list">
            {products.map((product) => (
              <li key={product.id}>
                <ProductCard product={product} />
              </li>
            ))}
          </ul>
          <div className={styles.pagination}>
            <Button
              variant="secondary"
              onClick={goToPrev}
              disabled={page === 0}
            >
              ←
            </Button>
            <span className={styles.pageInfo}>
              {page * pageSize + 1}–{Math.min((page + 1) * pageSize, total)} of {total}
            </span>
            <Button
              variant="secondary"
              onClick={goToNext}
              disabled={!hasMore}
            >
              →
            </Button>
          </div>
        </>
      )}
    </div>
  );
}
