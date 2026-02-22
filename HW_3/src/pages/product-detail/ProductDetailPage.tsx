import { useParams, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useGetProductByIdQuery } from '@/features/products/api/productsApi';
import { Button } from '@/shared/ui';
import styles from './ProductDetailPage.module.css';

export default function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { t } = useTranslation();
  const productId = id ? Number(id) : NaN;
  const { data: product, isLoading, isError, refetch } = useGetProductByIdQuery(productId, {
    skip: !Number.isInteger(productId),
  });

  if (!Number.isInteger(productId)) {
    return (
      <div className={styles.placeholder}>
        <p>{t('errors.generic')}</p>
        <Link to="/products"><Button>{t('products.backToList')}</Button></Link>
      </div>
    );
  }

  if (isLoading) {
    return <div className={styles.placeholder} aria-busy="true">{t('common.loading')}</div>;
  }

  if (isError || !product) {
    return (
      <div className={styles.placeholder}>
        <p>{t('errors.generic')}</p>
        <Button onClick={() => refetch()}>{t('common.retry')}</Button>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <Link to="/products" className={styles.backLink}>
        ← {t('products.backToList')}
      </Link>
      <div className={styles.layout}>
        <div className={styles.media}>
          {product.thumbnail && (
            <img
              src={product.thumbnail}
              alt=""
              className={styles.image}
            />
          )}
        </div>
        <div className={styles.info}>
          <h1 className={styles.title}>{product.title}</h1>
          <p className={styles.category}>{product.category}</p>
          <p className={styles.description}>{product.description}</p>
          <div className={styles.meta}>
            <span>{t('products.price')}: <strong>${product.price.toFixed(2)}</strong></span>
            <span>{t('products.rating')}: <strong>{product.rating}</strong></span>
          </div>
        </div>
      </div>
    </div>
  );
}
