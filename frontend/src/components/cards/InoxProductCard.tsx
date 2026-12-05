import { ArrowUpRight } from 'lucide-react';
import type { InoxProduct } from '../../types/site';
import { siteHref } from '../../utils/routing';
import { ResponsiveImage } from '../ui/ResponsiveImage';
import styles from './InoxProductCard.module.css';

interface InoxProductCardProps {
  product: InoxProduct;
}

/** Product cards always open the detail page in a new tab so the catalogue stays open. */
export function InoxProductCard({ product }: InoxProductCardProps) {
  return (
    <a
      className={styles.card}
      href={siteHref(product.path)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Xem chi tiết ${product.title} (mở tab mới)`}
    >
      <div className={styles.media}>
        <ResponsiveImage src={product.imageUrl} alt={product.imageAlt} sizes="(max-width: 700px) 50vw, 20vw" />
      </div>
      <div className={styles.content}>
        <h3>{product.title}</h3>
        <span className={styles.action}>Xem thông tin <ArrowUpRight aria-hidden="true" size={17} /></span>
      </div>
    </a>
  );
}
