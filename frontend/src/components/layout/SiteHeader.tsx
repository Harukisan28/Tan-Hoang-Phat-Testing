import { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronDown, ChevronRight, House, Mail, Menu, PhoneCall, X } from 'lucide-react';
import { companyProfile, navItems } from '../../data/siteData';
import { groupProductsByCategory, productCategorySlug, productSubcategorySlug } from '../../data/productCatalog';
import type { InoxProduct, RouteHref, RoutePath } from '../../types/site';
import { navigateTo, productCategoryPath, siteAsset, siteHref } from '../../utils/routing';
import { ProductSearch } from './ProductSearch';
import styles from './SiteHeader.module.css';

interface SiteHeaderProps {
  currentPath: RoutePath;
  products: InoxProduct[];
}

const isProductsPath = (path: RoutePath) => path === '/san-pham' || path.startsWith('/san-pham/');

export function SiteHeader({ currentPath, products }: SiteHeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProductsOpen, setIsProductsOpen] = useState(false);
  /** Mobile only: the arrow next to "Sản phẩm" expands the category list in place. */
  const [isMobileProductsOpen, setIsMobileProductsOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const menuPanelRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const productsRef = useRef<HTMLDivElement>(null);
  const productsTriggerRef = useRef<HTMLAnchorElement>(null);
  const skipProductsOpenOnFocusRef = useRef(false);
  const productCategories = useMemo(() => groupProductsByCategory(products), [products]);

  /* Publishes the sticky header height so long columns can offset their own sticky parts. */
  useEffect(() => {
    const header = headerRef.current;
    if (!header || typeof ResizeObserver === 'undefined') return;

    const observer = new ResizeObserver(([entry]) => {
      document.documentElement.style.setProperty(
        '--site-header-height',
        `${Math.round(entry.contentRect.height)}px`,
      );
    });

    observer.observe(header);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isMenuOpen) return;

    menuPanelRef.current?.querySelector<HTMLAnchorElement>('a')?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setIsMenuOpen(false);
      setIsMobileProductsOpen(false);
      menuButtonRef.current?.focus();
    };

    const handlePointerDown = (event: PointerEvent) => {
      if (menuPanelRef.current?.contains(event.target as Node) || menuButtonRef.current?.contains(event.target as Node)) return;
      setIsMenuOpen(false);
      setIsMobileProductsOpen(false);
      menuButtonRef.current?.focus();
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('pointerdown', handlePointerDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('pointerdown', handlePointerDown);
    };
  }, [isMenuOpen]);

  useEffect(() => {
    if (!isProductsOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      skipProductsOpenOnFocusRef.current = document.activeElement !== productsTriggerRef.current;
      setIsProductsOpen(false);
      productsTriggerRef.current?.focus();
    };

    const handlePointerDown = (event: PointerEvent) => {
      if (!productsRef.current?.contains(event.target as Node)) setIsProductsOpen(false);
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('pointerdown', handlePointerDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('pointerdown', handlePointerDown);
    };
  }, [isProductsOpen]);

  const closeMenus = () => {
    const shouldReturnFocus = isMenuOpen;
    setIsMenuOpen(false);
    setIsProductsOpen(false);
    setIsMobileProductsOpen(false);
    if (shouldReturnFocus) menuButtonRef.current?.focus();
  };

  const handleNavigate = (href: RouteHref) => {
    closeMenus();
    navigateTo(href);
  };

  const linkTo = (href: RouteHref) => (event: { preventDefault: () => void }) => {
    event.preventDefault();
    handleNavigate(href);
  };

  return (
    <header ref={headerRef} className={styles.header}>
      <div className={styles.mainBar}>
        <div className="container">
          <div className={styles.mastheadInner}>
            <a className={styles.logoLink} href={siteHref('/')} aria-label="Tân Hoàng Phát - Trang chủ" onClick={linkTo('/')}>
              <img src={siteAsset('/assets/tan-hoang-phat-logo.jpeg')} alt="Logo Tân Hoàng Phát" />
            </a>
            <div className={styles.mastheadSearch}>
              <ProductSearch id="desktop-product-search" products={products} />
            </div>
            <div className={styles.mastheadContact}>
              <a className={styles.hotline} href={`tel:${companyProfile.phone}`}>
                <PhoneCall aria-hidden="true" size={20} />
                <span><strong>Hotline</strong> {companyProfile.phone}</span>
              </a>
              <a className={styles.mastheadEmail} href={`mailto:${companyProfile.email}`}>
                <Mail aria-hidden="true" size={16} />
                <span>{companyProfile.email}</span>
              </a>
            </div>
            <button
              ref={menuButtonRef}
              className={styles.menuButton}
              type="button"
              aria-label={isMenuOpen ? 'Đóng menu' : 'Mở menu'}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-navigation"
              onClick={() => setIsMenuOpen((open) => !open)}
            >
              {isMenuOpen ? <X aria-hidden="true" size={22} /> : <Menu aria-hidden="true" size={22} />}
            </button>
          </div>
        </div>
      </div>

      <div className={styles.navBar}>
        <div className={styles.navInner}>
          <nav className={styles.desktopNav} aria-label="Điều hướng chính">
            {navItems.map((item) => {
              if (item.href === '/') {
                return (
                  <a
                    key={item.href}
                    className={`${styles.navLink} ${styles.homeLink} ${currentPath === '/' ? styles.homeLinkActive : ''}`}
                    href={siteHref('/')}
                    aria-label="Trang chủ"
                    aria-current={currentPath === '/' ? 'page' : undefined}
                    onClick={linkTo('/')}
                  >
                    <House aria-hidden="true" size={17} />
                    <span className="sr-only">{item.label}</span>
                  </a>
                );
              }

              if (item.href === '/san-pham') {
                const isActive = isProductsPath(currentPath);
                return (
                  <div
                    key={item.href}
                    ref={productsRef}
                    className={styles.productsItem}
                    onMouseEnter={() => setIsProductsOpen(true)}
                    onMouseLeave={(event) => {
                      if (!event.currentTarget.contains(document.activeElement)) setIsProductsOpen(false);
                    }}
                    onFocusCapture={() => {
                      if (skipProductsOpenOnFocusRef.current) {
                        skipProductsOpenOnFocusRef.current = false;
                        return;
                      }
                      setIsProductsOpen(true);
                    }}
                    onBlur={(event) => {
                      if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setIsProductsOpen(false);
                    }}
                  >
                    <a
                      ref={productsTriggerRef}
                      className={`${styles.navLink} ${styles.productsTrigger} ${isActive ? styles.navLinkActive : ''} ${isProductsOpen ? styles.productsTriggerOpen : ''}`.trim()}
                      href={siteHref('/san-pham')}
                      aria-expanded={isProductsOpen}
                      aria-controls="products-mega-menu"
                      aria-current={currentPath === '/san-pham' ? 'page' : undefined}
                      onClick={linkTo('/san-pham')}
                    >
                      {item.label}
                      <ChevronDown aria-hidden="true" size={14} className={isProductsOpen ? styles.productChevronOpen : ''} />
                    </a>

                    <div id="products-mega-menu" className={styles.megaMenu} hidden={!isProductsOpen}>
                      <div className={styles.megaHeader}>
                        <p>Danh mục sản phẩm</p>
                        <a href={siteHref('/san-pham')} onClick={linkTo('/san-pham')}>
                          Tất cả sản phẩm
                          <ChevronRight aria-hidden="true" size={15} />
                        </a>
                      </div>
                      <div className={styles.megaColumns}>
                        {productCategories.map((category) => {
                          const categoryHref = productCategoryPath(productCategorySlug(category.category));
                          const subcategories = category.subcategories.filter((group) => group.subcategory);

                          return (
                            <div className={styles.megaColumn} key={category.category}>
                              <a
                                className={styles.megaCategoryLink}
                                href={siteHref(categoryHref)}
                                onClick={linkTo(categoryHref)}
                              >
                                {category.category}
                              </a>

                              {/* Second level only; picking one opens the products of that sub-category. */}
                              <ul className={styles.megaSubcategoryList}>
                                {subcategories.length > 0 ? subcategories.map((group) => {
                                  const subcategoryHref = productCategoryPath(
                                    productCategorySlug(category.category),
                                    productSubcategorySlug(group.subcategory),
                                  );
                                  return (
                                    <li key={group.subcategory}>
                                      <a
                                        className={styles.megaSubcategoryLink}
                                        href={siteHref(subcategoryHref)}
                                        onClick={linkTo(subcategoryHref)}
                                      >
                                        {group.subcategory}
                                      </a>
                                    </li>
                                  );
                                }) : (
                                  <li>
                                    <a
                                      className={styles.megaSubcategoryLink}
                                      href={siteHref(categoryHref)}
                                      onClick={linkTo(categoryHref)}
                                    >
                                      Xem tất cả
                                    </a>
                                  </li>
                                )}
                              </ul>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                );
              }

              return (
                <a
                  key={item.href}
                  className={`${styles.navLink} ${currentPath === item.href ? styles.navLinkActive : ''}`.trim()}
                  href={siteHref(item.href)}
                  aria-current={currentPath === item.href ? 'page' : undefined}
                  onClick={linkTo(item.href)}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>
        </div>
      </div>

      <nav
        ref={menuPanelRef}
        id="mobile-navigation"
        className={`${styles.mobileNav} ${isMenuOpen ? styles.mobileNavOpen : ''}`.trim()}
        aria-label="Điều hướng di động"
        aria-hidden={!isMenuOpen}
      >
        <div className="container">
          {navItems.map((item) => {
            if (item.href !== '/san-pham') {
              return (
                <a
                  key={item.href}
                  className={`${styles.mobileNavLink} ${currentPath === item.href ? styles.mobileNavLinkActive : ''}`.trim()}
                  href={siteHref(item.href)}
                  tabIndex={isMenuOpen ? 0 : -1}
                  aria-current={currentPath === item.href ? 'page' : undefined}
                  onClick={linkTo(item.href)}
                >
                  <span>{item.label}</span>
                </a>
              );
            }

            /* Label goes to the catalogue; the arrow opens the category list under it. */
            return (
              <div key={item.href} className={styles.mobileNavGroup}>
                <div className={styles.mobileNavRow}>
                  <a
                    className={`${styles.mobileNavLink} ${isProductsPath(currentPath) ? styles.mobileNavLinkActive : ''}`.trim()}
                    href={siteHref('/san-pham')}
                    tabIndex={isMenuOpen ? 0 : -1}
                    aria-current={currentPath === '/san-pham' ? 'page' : undefined}
                    onClick={linkTo('/san-pham')}
                  >
                    <span>{item.label}</span>
                  </a>
                  <button
                    type="button"
                    className={`${styles.mobileNavToggle} ${isMobileProductsOpen ? styles.mobileNavToggleOpen : ''}`.trim()}
                    aria-expanded={isMobileProductsOpen}
                    aria-controls="mobile-products-panel"
                    aria-label={isMobileProductsOpen ? 'Thu gọn danh mục sản phẩm' : 'Mở danh mục sản phẩm'}
                    tabIndex={isMenuOpen ? 0 : -1}
                    onClick={() => setIsMobileProductsOpen((open) => !open)}
                  >
                    <ChevronDown
                      aria-hidden="true"
                      size={20}
                      className={isMobileProductsOpen ? styles.mobileArrowOpen : ''}
                    />
                  </button>
                </div>

                <div id="mobile-products-panel" className={styles.mobileProductsPanel} hidden={!isMobileProductsOpen}>
                  {productCategories.map((category) => {
                    const categoryHref = productCategoryPath(productCategorySlug(category.category));
                    const subcategories = category.subcategories.filter((group) => group.subcategory);

                    return (
                      <div className={styles.mobileCategoryBlock} key={category.category}>
                        <a
                          className={styles.mobileCategoryLink}
                          href={siteHref(categoryHref)}
                          tabIndex={isMenuOpen && isMobileProductsOpen ? 0 : -1}
                          onClick={linkTo(categoryHref)}
                        >
                          {category.category}
                        </a>
                        <ul className={styles.mobileSubcategoryList}>
                          {subcategories.length > 0 ? subcategories.map((group) => {
                            const subcategoryHref = productCategoryPath(
                              productCategorySlug(category.category),
                              productSubcategorySlug(group.subcategory),
                            );
                            return (
                              <li key={group.subcategory}>
                                <a
                                  className={styles.mobileSubcategoryLink}
                                  href={siteHref(subcategoryHref)}
                                  tabIndex={isMenuOpen && isMobileProductsOpen ? 0 : -1}
                                  onClick={linkTo(subcategoryHref)}
                                >
                                  {group.subcategory}
                                </a>
                              </li>
                            );
                          }) : (
                            <li>
                              <a
                                className={styles.mobileSubcategoryLink}
                                href={siteHref(categoryHref)}
                                tabIndex={isMenuOpen && isMobileProductsOpen ? 0 : -1}
                                onClick={linkTo(categoryHref)}
                              >
                                Xem tất cả
                              </a>
                            </li>
                          )}
                        </ul>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </nav>
    </header>
  );
}
