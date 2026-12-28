import { ArrowRight } from 'lucide-react';
import type { InoxProduct, RouteHref } from '../types/site';
import { siteHref } from '../utils/routing';
import { HeroBannerCarousel } from '../components/home/HeroBannerCarousel';
import { InoxProductCard } from '../components/cards/InoxProductCard';
import { ProofStrip } from '../components/home/ProofStrip';
import { BusinessAreasSection } from '../components/sections/BusinessAreasSection';
import { EnquiryCta } from '../components/sections/EnquiryCta';
import { SupplyCatalogue } from '../components/sections/SupplyCatalogue';
import { Reveal } from '../components/ui/Reveal';
import styles from './HomePage.module.css';

interface HomePageProps {
  products: InoxProduct[];
  onNavigate: (href: RouteHref) => void;
}

/** How many catalogue entries the homepage previews. */
const homeProductCount = 5;

/**
 * The homepage opens with the banner carousel, names the five business areas,
 * lists the eight supply groups, previews the first five catalogue products and
 * closes with the enquiry band. The full company story lives on /gioi-thieu.
 */
export function HomePage({ products, onNavigate }: HomePageProps) {
  const goTo = (href: RouteHref) => (event: { preventDefault: () => void }) => {
    event.preventDefault();
    onNavigate(href);
  };

  const previewProducts = products.slice(0, homeProductCount);

  return (
    <>
      <HeroBannerCarousel />

      <BusinessAreasSection onNavigate={onNavigate} headingId="home-areas-title" />

      <SupplyCatalogue products={products} onNavigate={onNavigate} headingId="home-supply-title" />

      <section className={styles.productsSection} aria-labelledby="home-products-title">
        <div className="container">
          <Reveal>
            <div className={styles.productsHeader}>
              <h2 id="home-products-title" className={styles.productsTitle}>Sản phẩm bán chạy</h2>
              <a className={styles.productsLink} href={siteHref('/san-pham')} onClick={goTo('/san-pham')}>
                Tất cả sản phẩm
                <ArrowRight aria-hidden="true" size={17} />
              </a>
            </div>
          </Reveal>

          {previewProducts.length > 0 ? (
            <Reveal delay={120}>
              <div className={styles.productGrid}>
                {previewProducts.map((product) => (
                  <InoxProductCard key={product.slug} product={product} />
                ))}
              </div>
            </Reveal>
          ) : (
            <p className={styles.productsEmpty}>
              Danh mục sản phẩm đang được cập nhật. Vui lòng xem lại sau hoặc liên hệ để được tư vấn.
            </p>
          )}
        </div>
      </section>

      <ProofStrip />

      <EnquiryCta onNavigate={onNavigate} headingId="home-cta-title" />
    </>
  );
}
