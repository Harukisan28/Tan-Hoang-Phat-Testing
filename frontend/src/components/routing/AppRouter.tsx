import { useEffect, useState } from 'react';
import { SiteFooter } from '../layout/SiteFooter';
import { SiteHeader } from '../layout/SiteHeader';
import { FloatingContactActions } from '../layout/FloatingContactActions';
import { ScrollToTop } from '../layout/ScrollToTop';
import { ContactPage } from '../../pages/ContactPage';
import { HomePage } from '../../pages/HomePage';
import { IntroductionPage } from '../../pages/IntroductionPage';
import { PrivacyPolicyPage } from '../../pages/PrivacyPolicyPage';
import { ProductDetailPage } from '../../pages/ProductDetailPage';
import { ProductsPage } from '../../pages/ProductsPage';
import { useProductCatalog } from '../../hooks/useProductCatalog';
import type { RouteHref, RoutePath } from '../../types/site';
import {
  getCategorySlugFromPath,
  getCurrentPath,
  getSubcategorySlugFromPath,
  navigateTo,
  siteHref,
} from '../../utils/routing';

function NotFoundPage({ onNavigate }: { onNavigate: (href: RoutePath) => void }) {
  return (
    <section className="section">
      <div className="container">
        <p className="eyebrow">Không tìm thấy trang</p>
        <h1 className="page-title">Nội dung bạn tìm kiếm chưa sẵn sàng.</h1>
        <p className="lead">Hãy quay lại trang chủ để khám phá năng lực, lĩnh vực kinh doanh và sản phẩm của Tân Hoàng Phát.</p>
        <div className="button-row not-found-actions">
          <a className="button-link" href={siteHref('/')} onClick={(event) => { event.preventDefault(); onNavigate('/'); }}>Về trang chủ</a>
        </div>
      </div>
    </section>
  );
}

/** Shown when a product link is opened before the browser has the sheet. */
function CatalogLoadingPage() {
  return (
    <section className="section" aria-busy="true">
      <div className="container">
        <p className="eyebrow">Đang tải sản phẩm</p>
        <h1 className="page-title">Danh mục sản phẩm đang được tải.</h1>
      </div>
    </section>
  );
}

export function AppRouter() {
  const [path, setPath] = useState<RoutePath | null>(() => getCurrentPath());
  const { products, status } = useProductCatalog();

  useEffect(() => {
    const handlePopState = () => setPath(getCurrentPath());
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleNavigate = (href: RouteHref) => {
    const currentHref = `${getCurrentPath() ?? ''}${window.location.hash}`;
    if (href === currentHref) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    navigateTo(href);
  };

  const renderPage = () => {
    if (path === '/san-pham') {
      return <ProductsPage products={products} onNavigate={handleNavigate} />;
    }

    if (path?.startsWith('/san-pham/danh-muc/')) {
      return (
        <ProductsPage
          products={products}
          categorySlug={getCategorySlugFromPath(path)}
          subcategorySlug={getSubcategorySlugFromPath(path)}
          isLoading={status === 'loading'}
          onNavigate={handleNavigate}
        />
      );
    }

    if (path?.startsWith('/san-pham/')) {
      const product = products.find((item) => item.path === path);

      if (product) {
        /* Same-category neighbours, so the page ends on something to browse next. */
        const relatedProducts = products
          .filter((item) => item.category === product.category && item.slug !== product.slug)
          .slice(0, 4);

        return (
          <ProductDetailPage
            product={product}
            relatedProducts={relatedProducts}
            onNavigate={handleNavigate}
          />
        );
      }

      /* Every card opens its own tab, so a detail link often arrives mid-fetch. */
      if (status === 'loading') return <CatalogLoadingPage />;

      return <NotFoundPage onNavigate={handleNavigate} />;
    }

    switch (path) {
      case '/':
        return <HomePage products={products} onNavigate={handleNavigate} />;
      case '/gioi-thieu':
        return <IntroductionPage onNavigate={handleNavigate} />;
      case '/lien-he':
        return <ContactPage products={products} onNavigate={handleNavigate} />;
      case '/chinh-sach-bao-mat':
        return <PrivacyPolicyPage onNavigate={handleNavigate} />;
      default:
        return <NotFoundPage onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="site-shell">
      <ScrollToTop path={path ?? 'not-found'} />
      <SiteHeader currentPath={path ?? '/'} products={products} />
      <main>{renderPage()}</main>
      <SiteFooter />
      {/* The contact page is itself the contact surface, and the floating buttons would cover its submit row. */}
      {path !== '/lien-he' && <FloatingContactActions />}
    </div>
  );
}
