import { ArrowUpRight, LayoutGrid, PackageSearch } from 'lucide-react';
import { Fragment, useMemo } from 'react';
import { findCategoryBySlug, groupProductsByCategory, productCategorySlug } from '../data/productCatalog';
import type { InoxProduct, RouteHref } from '../types/site';
import { productCategoryPath, siteHref } from '../utils/routing';
import { InoxProductCard } from '../components/cards/InoxProductCard';
import { PageHero } from '../components/sections/PageHero';
import { Reveal } from '../components/ui/Reveal';
import styles from './ProductsPage.module.css';

interface ProductsPageProps {
  products: InoxProduct[];
  categorySlug?: string;
  onNavigate: (href: RouteHref) => void;
}

export function ProductsPage({ products, categorySlug, onNavigate }: ProductsPageProps) {
  const categories = useMemo(() => groupProductsByCategory(products), [products]);
  const activeCategory = useMemo(
    () => (categorySlug ? findCategoryBySlug(categories, categorySlug) : null),
    [categories, categorySlug],
  );

  const heading = activeCategory ? activeCategory.category : 'Tất cả sản phẩm';
  const description = activeCategory
    ? `Toàn bộ ${activeCategory.products.length} sản phẩm thuộc nhóm ${activeCategory.category.toLowerCase()} đang được Tân Hoàng Phát cung cấp và gia công theo yêu cầu.`
    : 'Toàn bộ sản phẩm Tân Hoàng Phát đang cung cấp, xếp theo từng thể loại. Bấm vào một sản phẩm để xem thông tin chi tiết hoặc chọn thể loại ở cột bên trái.';

  const renderCategoryLink = (label: string, href: RouteHref, count: number, isActive: boolean) => (
    <a
      className={`${styles.categoryLink} ${isActive ? styles.categoryLinkActive : ''}`.trim()}
      href={siteHref(href)}
      aria-current={isActive ? 'page' : undefined}
      onClick={(event) => {
        event.preventDefault();
        onNavigate(href);
      }}
    >
      <span>{label}</span>
      <span className={styles.categoryCount}>{count}</span>
    </a>
  );

  const renderGrid = (items: InoxProduct[]) => (
    <Reveal className={styles.productGrid}>
      {items.map((product) => <InoxProductCard key={product.slug} product={product} />)}
    </Reveal>
  );

  return (
    <>
      <PageHero
        title="Sản phẩm"
        description="Sản phẩm inox và chi tiết cơ khí do Tân Hoàng Phát cung cấp, sắp xếp theo từng nhóm để bạn tìm đúng loại nhanh hơn."
        currentLabel={activeCategory ? activeCategory.category : 'Sản phẩm'}
        parents={activeCategory ? [{ label: 'Sản phẩm', href: '/san-pham' }] : undefined}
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
            <aside className={styles.sidebar} aria-label="Danh mục sản phẩm">
              <p className={styles.sidebarTitle}>Danh mục sản phẩm</p>
              <nav className={styles.categoryNav}>
                {renderCategoryLink('Tất cả sản phẩm', '/san-pham', products.length, !activeCategory)}
                {categories.map((category) => {
                  const href = productCategoryPath(productCategorySlug(category.category));
                  return (
                    <Fragment key={category.category}>
                      {renderCategoryLink(category.category, href, category.products.length, activeCategory?.category === category.category)}
                    </Fragment>
                  );
                })}
              </nav>
              <p className={styles.sidebarHint}>
                Không thấy nhóm cần tìm? Sản phẩm mới được cập nhật từ danh mục của công ty.
              </p>
            </aside>

            <div className={styles.catalogMain}>
              <header className={styles.catalogHeader}>
                <h2 id="catalog-title" className={styles.catalogTitle}>{heading}</h2>
                <p className={styles.catalogDescription}>{description}</p>
                <p className={styles.catalogCount}>
                  {activeCategory ? activeCategory.products.length : products.length} sản phẩm
                  {activeCategory && (
                    <>
                      {' · '}
                      <a
                        className={styles.resetLink}
                        href={siteHref('/san-pham')}
                        onClick={(event) => { event.preventDefault(); onNavigate('/san-pham'); }}
                      >
                        Xem tất cả
                        <ArrowUpRight aria-hidden="true" size={14} />
                      </a>
                    </>
                  )}
                </p>
              </header>

              {activeCategory ? (
                activeCategory.products.length > 0 ? (
                  renderGrid(activeCategory.products)
                ) : (
                  <div className={styles.emptyState}>
                    <PackageSearch aria-hidden="true" size={30} strokeWidth={1.6} />
                    <h3>Nhóm sản phẩm này đang được cập nhật.</h3>
                    <p>Vui lòng chọn nhóm khác hoặc liên hệ để được tư vấn sản phẩm tương đương.</p>
                  </div>
                )
              ) : (
                <div className={styles.categoryList}>
                  {categories.map((category, index) => (
                    <section
                      key={category.category}
                      className={styles.categoryBlock}
                      aria-labelledby={`category-${productCategorySlug(category.category)}`}
                    >
                      <header className={styles.categoryBlockHeader}>
                        <h3 id={`category-${productCategorySlug(category.category)}`} className={styles.categoryBlockTitle}>
                          <span className={styles.categoryIndex} aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                          {category.category}
                        </h3>
                        <span className={styles.categoryBlockCount}>{category.products.length} sản phẩm</span>
                      </header>
                      {category.products.length > 0 ? (
                        renderGrid(category.products)
                      ) : (
                        <p className={styles.categoryBlockEmpty}>Nhóm này đang được cập nhật sản phẩm.</p>
                      )}
                    </section>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
