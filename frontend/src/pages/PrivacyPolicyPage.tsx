import type { MouseEvent } from 'react';
import { ArrowUpRight, Globe, Mail, MapPin, PhoneCall, ShieldCheck } from 'lucide-react';
import { companyProfile } from '../data/siteData';
import { privacyPolicy } from '../data/privacyPolicy';
import type { RoutePath } from '../types/site';
import { displayUrl } from '../utils/format';
import { siteHref } from '../utils/routing';
import styles from './PrivacyPolicyPage.module.css';

interface PrivacyPolicyPageProps {
  onNavigate: (href: RoutePath) => void;
}

export function PrivacyPolicyPage({ onNavigate }: PrivacyPolicyPageProps) {
  const handleNavigate = (event: MouseEvent<HTMLAnchorElement>, href: RoutePath) => {
    event.preventDefault();
    onNavigate(href);
  };

  return (
    <article className={styles.page}>
      <div className="container">
        <div className={styles.sheet}>
          <header className={styles.hero}>
            <p className="eyebrow">{privacyPolicy.eyebrow}</p>
            <h1 className="page-title">{privacyPolicy.title}</h1>
            <p className="lead">{privacyPolicy.lead}</p>
            <p className={styles.meta}>
              <span>
                <ShieldCheck aria-hidden="true" size={15} />
                Áp dụng cho {displayUrl(companyProfile.website)} và hệ thống dữ liệu nội bộ
              </span>
            </p>
          </header>

          <div className={styles.document}>
            {privacyPolicy.sections.map((section) => (
              <section key={section.id} id={section.id} className={styles.section}>
                <h2 className={styles.sectionTitle}>{section.title}</h2>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </section>
            ))}

            <section id="lien-he" className={styles.section}>
              <h2 className={styles.sectionTitle}>Liên hệ</h2>
              <p>Nếu có câu hỏi nào về chính sách bảo mật này, quý khách vui lòng liên hệ với chúng tôi theo thông tin dưới đây.</p>
              <ul className={styles.contactList}>
                <li>
                  <MapPin aria-hidden="true" size={17} />
                  <span><strong>Địa chỉ</strong> {companyProfile.address}</span>
                </li>
                <li>
                  <PhoneCall aria-hidden="true" size={17} />
                  <span><strong>Điện thoại</strong> <a href={`tel:${companyProfile.phone}`}>{companyProfile.phone}</a></span>
                </li>
                <li>
                  <Mail aria-hidden="true" size={17} />
                  <span><strong>Email</strong> <a href={`mailto:${companyProfile.email}`}>{companyProfile.email}</a></span>
                </li>
                <li>
                  <Globe aria-hidden="true" size={17} />
                  <span>
                    <strong>Website</strong>{' '}
                    <a href={companyProfile.website} target="_blank" rel="noreferrer">{displayUrl(companyProfile.website)}</a>
                  </span>
                </li>
              </ul>
            </section>

            <p className={styles.closing}>{privacyPolicy.closing}</p>

            <div className={styles.actions}>
              <a
                className="button-link button-link--outline"
                href={siteHref('/lien-he')}
                onClick={(event) => handleNavigate(event, '/lien-he')}
              >
                Gửi câu hỏi cho Tân Hoàng Phát
                <ArrowUpRight aria-hidden="true" size={16} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
