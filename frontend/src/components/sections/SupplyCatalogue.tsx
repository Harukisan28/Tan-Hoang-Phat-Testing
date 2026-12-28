import { useMemo } from 'react';
import {
  findCategoryByKeywords,
  groupProductsByCategory,
  productCategorySlug,
} from '../../data/productCatalog';
import { supplyCategories } from '../../data/supplyCategories';
import type { InoxProduct, RouteHref } from '../../types/site';
import { productCategoryPath, siteAsset, siteHref } from '../../utils/routing';
import { ProcessHeading } from '../ui/ProcessHeading';
import { Reveal } from '../ui/Reveal';
import styles from './SupplyCatalogue.module.css';

interface SupplyCatalogueProps {
  products: InoxProduct[];
  onNavigate: (href: RouteHref) => void;
  headingId?: string;
}

/**
 * The eight supply groups as photo tiles with their name underneath. A tile
 * follows the catalogue category that matches its name, so new sheet categories
 * link themselves; a group without one lands on the "đang cập nhật" page.
 */
export function SupplyCatalogue({
  products,
  onNavigate,
  headingId = 'supply-catalogue-title',
}: SupplyCatalogueProps) {
  const tiles = useMemo(() => {
    const categories = groupProductsByCategory(products);
    return supplyCategories.map((group) => {
      const category = findCategoryByKeywords(categories, group.matchKeywords);
      return {
        ...group,
        href: productCategoryPath(productCategorySlug(category?.category ?? group.title)),
        isReady: Boolean(category),
      };
    });
  }, [products]);

  return (
    <section className={`${styles.section} section`} aria-labelledby={headingId}>
      <div className="container">
        <Reveal>
          <ProcessHeading id={headingId}>Sản phẩm cung cấp</ProcessHeading>
        </Reveal>

        <Reveal delay={120}>
          <ul className={styles.grid}>
            {tiles.map((tile) => (
              <li key={tile.title} className={styles.item}>
                <a
                  className={styles.tile}
                  href={siteHref(tile.href)}
                  onClick={(event) => {
                    event.preventDefault();
                    onNavigate(tile.href);
                  }}
                >
                  <span className={styles.media}>
                    <img
                      src={siteAsset(tile.image)}
                      alt={tile.title}
                      width={900}
                      height={900}
                      loading="lazy"
                      decoding="async"
                    />
                  </span>
                  <span className={styles.caption}>{tile.title}</span>
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
