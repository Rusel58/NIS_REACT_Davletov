import { memo } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import type { Product } from '@/entities/product';
import styles from './ProductCard.module.css';

interface ProductCardProps {
  product: Product;
}

export const ProductCard = memo(function ProductCard({ product }: ProductCardProps) {
  const { t } = useTranslation();
  return (
    <Link to={`/products/${product.id}`} className={styles.card}>
      {product.thumbnail && (
        <div className={styles.imageWrap}>
          <img
            src={product.thumbnail}
            alt=""
            className={styles.image}
            loading="lazy"
          />
        </div>
      )}
      <div className={styles.content}>
        <h3 className={styles.title}>{product.title}</h3>
        <div className={styles.meta}>
          <span>{product.category}</span>
          <span>{t('products.rating')}: {product.rating}</span>
        </div>
        <p className={styles.price}>
          {t('products.price')}: ${product.price.toFixed(2)}
        </p>
      </div>
    </Link>
  );
});
