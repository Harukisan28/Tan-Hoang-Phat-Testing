import type { MouseEvent } from 'react';
import { ArrowUpRight, Factory, Globe, Mail, MapPin, MessageCircle, PhoneCall } from 'lucide-react';
import { companyProfile, navItems } from '../../data/siteData';
import { groupProductsByCategory, productCategorySlug } from '../../data/productCatalog';
import type { InoxProduct, RouteHref } from '../../types/site';
import { displayUrl } from '../../utils/format';
import { navigateTo, productCategoryPath, siteHref } from '../../utils/routing';
import styles from './SiteFooter.module.css';

interface SiteFooterProps {
  products: InoxProduct[];
}

/** The footer is a directory, so it lists at most six groups before linking to the full catalogue. */
const footerCategoryLimit = 6;

export function SiteFooter({ products }: SiteFooterProps) {
  const handleNavigate = (event: MouseEvent<HTMLAnchorElement>, href: RouteHref) => {
    event.preventDefault();
    navigateTo(href);
  };

  const categories = groupProductsByCategory(products).slice(0, footerCategoryLimit);

  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.grid}>
          <div className={styles.about}>
            <h2 className={styles.title}>Công ty</h2>
            <p className={styles.legalName}>{companyProfile.legalName}</p>
            <p className={styles.aboutText}>{companyProfile.description}</p>
            <nav className={styles.pageLinks} aria-label="Liên kết trang">
              {navItems.map((item) => (
                <a key={item.href} href={siteHref(item.href)} onClick={(event) => handleNavigate(event, item.href)}>
                  {item.label}
                  <ArrowUpRight aria-hidden="true" size={13} />
                </a>
              ))}
            </nav>
          </div>

          <div>
            <h2 className={styles.title}>Văn phòng &amp; xưởng</h2>
            <ul className={styles.list}>
              <li>
                <MapPin aria-hidden="true" size={17} />
                <span><strong>Trụ sở</strong> {companyProfile.address}</span>
              </li>
              <li>
                <Factory aria-hidden="true" size={17} />
                <span><strong>Xưởng sản xuất</strong> {companyProfile.workshop}</span>
              </li>
            </ul>
          </div>

          <div>
            <h2 className={styles.title}>Danh mục sản phẩm</h2>
            {categories.length > 0 ? (
              <ul className={styles.categoryList}>
                {categories.map((category) => {
                  const href = productCategoryPath(productCategorySlug(category.category));
                  return (
                    <li key={category.category}>
                      <a className={styles.categoryLink} href={siteHref(href)} onClick={(event) => handleNavigate(event, href)}>
                        <span className={styles.categoryName}>{category.category}</span>
                        <span className={styles.categoryCount}>{category.products.length}</span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            ) : (
              <p className={styles.aboutText}>Danh mục sản phẩm đang được cập nhật.</p>
            )}
            <a className={styles.allLink} href={siteHref('/san-pham')} onClick={(event) => handleNavigate(event, '/san-pham')}>
              Tất cả sản phẩm
              <ArrowUpRight aria-hidden="true" size={13} />
            </a>
          </div>

          <div>
            <h2 className={styles.title}>Liên hệ</h2>
            <a className={styles.hotline} href={`tel:${companyProfile.phone}`}>
              <PhoneCall aria-hidden="true" size={19} />
              {companyProfile.phone}
            </a>
            <ul className={styles.list}>
              <li>
                <MessageCircle aria-hidden="true" size={17} />
                <a href={`https://zalo.me/${companyProfile.phone}`} target="_blank" rel="noopener noreferrer">
                  Nhắn Zalo {companyProfile.phone}
                </a>
              </li>
              <li>
                <Mail aria-hidden="true" size={17} />
                <a href={`mailto:${companyProfile.email}`}>{companyProfile.email}</a>
              </li>
              <li>
                <Globe aria-hidden="true" size={17} />
                <a href={companyProfile.website} target="_blank" rel="noreferrer">{displayUrl(companyProfile.website)}</a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className={styles.bottomBar}>
        <div className="container">
          <div className={styles.bottom}>
            <span>© {new Date().getFullYear()} {companyProfile.legalName}. Bảo lưu mọi quyền.</span>
            <span className={styles.slogan}>{companyProfile.tagline}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
