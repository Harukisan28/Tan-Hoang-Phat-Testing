import { ArrowDownAZ, ArrowDownZA, LayoutGrid, PackageSearch } from 'lucide-react';

import { useEffect, useMemo, useState } from 'react';
import {
  findCategoryBySlug,
  findSubcategoryBySlug,
  groupProductsByCategory,
  productCategorySlug,
  productSubcategorySlug,
  sortProductsAlphabetically,
  type ProductSortDirection,
} from '../data/productCatalog';
import type { InoxProduct, RouteHref } from '../types/site';
import { productCategoryPath } from '../utils/routing';
import { InoxProductCard } from '../components/cards/InoxProductCard';
import { PageHero } from '../components/sections/PageHero';
import { Reveal } from '../components/ui/Reveal';
import styles from './ProductsPage.module.css';

interface ProductsPageProps {
  products: InoxProduct[];
  categorySlug?: string;
  subcategorySlug?: string;
  onNavigate: (href: RouteHref) => void;
}

const sortOptions: { value: ProductSortDirection; label: string; icon: typeof ArrowDownAZ }[] = [
  { value: 'asc', label: 'A → Z', icon: ArrowDownAZ },
  { value: 'desc', label: 'Z → A', icon: ArrowDownZA },
];

export function ProductsPage({ products, categorySlug, subcategorySlug, onNavigate }: ProductsPageProps) {
  const [sortDirection, setSortDirection] = useState<ProductSortDirection>('asc');
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);

  const categories = useMemo(() => groupProductsByCategory(products), [products]);
  const activeCategory = useMemo(
    () => (categorySlug ? findCategoryBySlug(categories, categorySlug) : null),
    [categories, categorySlug],
  );
  const activeSubcategory = useMemo(
    () => (subcategorySlug ? findSubcategoryBySlug(activeCategory, subcategorySlug) : null),
    [activeCategory, subcategorySlug],
  );

  // A deep link to a category ticks that category in the list; links to a sub-category narrow the pool.
  const activeCategoryName = activeCategory?.category;
  useEffect(() => {
    if (activeCategoryName) setSelectedCategories([activeCategoryName]);
  }, [activeCategoryName]);

  const visibleProducts = useMemo(() => {
    const pool = activeSubcategory ? activeSubcategory.products : products;
    const filtered = selectedCategories.length > 0
      ? pool.filter((product) => selectedCategories.includes(product.category))
      : pool;
    return sortProductsAlphabetically(filtered, sortDirection);
  }, [activeSubcategory, products, selectedCategories, sortDirection]);

  const categoryHref = activeCategory
    ? productCategoryPath(productCategorySlug(activeCategory.category))
    : '/san-pham';
  const namedSubcategories = activeCategory?.subcategories.filter((group) => group.subcategory) ?? [];
  const isFiltered = selectedCategories.length > 0;

  const heading = activeSubcategory?.subcategory
    ?? (selectedCategories.length === 1
      ? selectedCategories[0]
      : selectedCategories.length > 1
        ? `${selectedCategories.length} nhóm đã chọn`
        : 'Tất cả sản phẩm');

  const description = activeSubcategory && activeCategory
    ? `${activeSubcategory.products.length} sản phẩm thuộc nhóm ${activeSubcategory.subcategory.toLowerCase()} của ${activeCategory.category.toLowerCase()}.`
    : isFiltered
      ? 'Danh sách đang lọc theo ô danh mục bên trái. Bỏ chọn để xem lại toàn bộ sản phẩm.'
      : 'Toàn bộ sản phẩm Tân Hoàng Phát đang cung cấp. Tích một hoặc nhiều loại sản phẩm ở cột bên trái để lọc danh sách.';

  const toggleCategory = (category: string) => {
    setSelectedCategories((current) => (
      current.includes(category) ? current.filter((item) => item !== category) : [...current, category]
    ));
    // Leaving a category link keeps the address and the checkbox list in step.
    if (categorySlug) onNavigate('/san-pham');
  };

  const clearFilters = () => {
    setSelectedCategories([]);
    if (categorySlug) onNavigate('/san-pham');
  };

  return (
    <>
      <PageHero
        title="Sản phẩm"
        description="Sản phẩm inox và chi tiết cơ khí do Tân Hoàng Phát cung cấp, lọc theo danh mục và sắp xếp theo tên A–Z hoặc Z–A."
        currentLabel={activeSubcategory?.subcategory ?? activeCategory?.category ?? 'Sản phẩm'}
        parents={[
          ...(activeCategory ? [{ label: 'Sản phẩm', href: '/san-pham' as RouteHref }] : []),
          ...(activeSubcategory && activeCategory ? [{ label: activeCategory.category, href: categoryHref }] : []),
        ]}
        onNavigate={onNavigate}
      >
        <div className={styles.heroMeta}>
          <span><LayoutGrid aria-hidden="true" size={17} />{categories.length} nhóm sản phẩm</span>
          <span>{products.length} sản phẩm đang giới thiệu</span>
        </div>
      </PageHero>

      <section className={`${styles.catalogSection} section`} aria-labelledby="catalog-title">
        <div className="container">
          <div className={styles.catalogLayout}>
            <aside className={styles.categoryPanel} aria-label="Danh mục sản phẩm">
              <p className={styles.categoryPanelTitle}>Danh mục sản phẩm</p>
              <div className={styles.categoryOptions}>
                {categories.map((category) => {
                  const isChecked = selectedCategories.includes(category.category);
                  return (
                    <label key={category.category} className={styles.categoryOption}>
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => toggleCategory(category.category)}
                      />
                      <span className={styles.categoryOptionName}>{category.category}</span>
                    </label>
                  );
                })}
              </div>
              {isFiltered && (
                <button type="button" className={styles.clearFilter} onClick={clearFilters}>
                  Bỏ lọc, xem tất cả sản phẩm
                </button>
              )}
            </aside>

            <div className={styles.catalogMain}>
              <header className={styles.catalogHeader}>
                <div className={styles.catalogHeaderTop}>
                  <div className={styles.catalogHeaderCopy}>
                    <h2 id="catalog-title" className={styles.catalogTitle}>{heading}</h2>
                    <p className={styles.catalogDescription}>{description}</p>
                  </div>
                  <div className={styles.sortControl} role="group" aria-label="Thứ tự sắp xếp">
                    <span className={styles.sortLabel}>Sắp xếp</span>
                    {sortOptions.map(({ value, label, icon: Icon }) => {
                      const isActive = sortDirection === value;
                      return (
                        <button
                          key={value}
                          type="button"
                          className={`${styles.sortButton} ${isActive ? styles.sortButtonActive : ''}`.trim()}
                          aria-pressed={isActive}
                          onClick={() => setSortDirection(value)}
                        >
                          <Icon aria-hidden="true" size={15} />
                          {label}
                        </button>
                      );
                    })}
                  </div>
                </div>
                <p className={styles.catalogCount}>{visibleProducts.length} sản phẩm</p>
              </header>

              {namedSubcategories.length > 0 && activeCategory && (
                <div className={styles.subcategoryFilter} role="group" aria-label={`Nhóm con của ${activeCategory.category}`}>
                  <button
                    type="button"
                    className={`${styles.subcategoryChip} ${!activeSubcategory ? styles.subcategoryChipActive : ''}`.trim()}
                    aria-pressed={!activeSubcategory}
                    onClick={() => onNavigate(categoryHref)}
                  >
                    Tất cả
                  </button>
                  {namedSubcategories.map((group) => {
                    const href = productCategoryPath(
                      productCategorySlug(activeCategory.category),
                      productSubcategorySlug(group.subcategory),
                    );
                    const isActive = activeSubcategory?.subcategory === group.subcategory;
                    return (
                      <button
                        key={group.subcategory}
                        type="button"
                        className={`${styles.subcategoryChip} ${isActive ? styles.subcategoryChipActive : ''}`.trim()}
                        aria-pressed={isActive}
                        onClick={() => onNavigate(href)}
                      >
                        {group.subcategory}
                      </button>
                    );
                  })}
                </div>
              )}

              {visibleProducts.length > 0 ? (
                <Reveal className={styles.productGrid}>
                  {visibleProducts.map((product) => (
                    <InoxProductCard key={product.slug} product={product} />
                  ))}
                </Reveal>
              ) : (
                <div className={styles.emptyState}>
                  <PackageSearch aria-hidden="true" size={30} strokeWidth={1.6} />
                  <h3>Chưa có sản phẩm trong nhóm đã chọn.</h3>
                  <p>Bỏ một vài ô danh mục hoặc liên hệ để được tư vấn sản phẩm tương đương.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
