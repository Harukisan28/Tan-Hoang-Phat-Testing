import type { MouseEvent } from 'react';
import { Factory, Globe, Mail, MapPin, PhoneCall } from 'lucide-react';
import { companyProfile, navItems } from '../../data/siteData';
import type { RouteHref, RoutePath } from '../../types/site';
import { displayUrl } from '../../utils/format';
import { navigateTo, siteAsset, siteHref } from '../../utils/routing';
import styles from './SiteFooter.module.css';

/**
 * The privacy policy opens in its own tab, so a visitor reading the footer keeps
 * the page they were browsing in place.
 */
const privacyPolicyPath: RoutePath = '/chinh-sach-bao-mat';

export function SiteFooter() {
  const handleNavigate = (event: MouseEvent<HTMLAnchorElement>, href: RouteHref) => {
    event.preventDefault();
    navigateTo(href);
  };

  /* Falls back to the full address if it has no "@", so the wrap hint is always safe. */
  const [emailUser, emailDomain] = companyProfile.email.split('@');

  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.grid}>
          <div className={styles.about}>
            <a
              className={styles.brand}
              href={siteHref('/')}
              aria-label="Tân Hoàng Phát - Trang chủ"
              onClick={(event) => handleNavigate(event, '/')}
            >
              <img
                src={siteAsset('/assets/tan-hoang-phat-logo.jpeg')}
                alt={`Logo ${companyProfile.legalName}`}
              />
            </a>
            <p className={styles.legalName}>{companyProfile.legalName}</p>
            <p className={styles.aboutText}>{companyProfile.description}</p>
          </div>

          {/* Address and contact share one column, the way the reference groups them. */}
          <div className={styles.details}>
            <div>
              <h2 className={styles.title}>Văn phòng &amp; xưởng</h2>
              <ul className={styles.list}>
                <li>
                  <MapPin aria-hidden="true" size={17} />
                  <span><strong>Trụ sở:</strong> {companyProfile.address}</span>
                </li>
                <li>
                  <Factory aria-hidden="true" size={17} />
                  <span><strong>Xưởng sản xuất:</strong> {companyProfile.workshop}</span>
                </li>
              </ul>
            </div>

            <div>
              <h2 className={styles.title}>Liên hệ</h2>
              {/* One list keeps every row of this block on the same rhythm. */}
              <ul className={styles.list}>
                {companyProfile.contacts.map((contact) => (
                  <li key={contact.phone}>
                    <PhoneCall aria-hidden="true" size={17} />
                    <a href={`tel:${contact.phone}`}>
                      {contact.name}: {contact.phone}
                    </a>
                  </li>
                ))}
                <li>
                  <Mail aria-hidden="true" size={17} />
                  <a href={`mailto:${companyProfile.email}`}>
                    {emailDomain ? <>{emailUser}@<wbr />{emailDomain}</> : companyProfile.email}
                  </a>
                </li>
                <li>
                  <Globe aria-hidden="true" size={17} />
                  <a href={companyProfile.website} target="_blank" rel="noreferrer">{displayUrl(companyProfile.website)}</a>
                </li>
              </ul>
            </div>
          </div>

          <div className={styles.links}>
            <h2 className={styles.title}>Truy cập nhanh</h2>
            <ul className={styles.quickList}>
              {navItems.map((item) => (
                <li key={item.href}>
                  <a href={siteHref(item.href)} onClick={(event) => handleNavigate(event, item.href)}>
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                {/* Listed with the other shortcuts; the policy itself opens in its own tab. */}
                <a href={siteHref(privacyPolicyPath)} target="_blank" rel="noopener noreferrer">
                  Chính sách bảo mật
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className={styles.bottomBar}>
        <div className="container">
          <div className={styles.bottom}>
            <span>© {new Date().getFullYear()} {companyProfile.legalName}. All rights reserved.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
