import { companyProfile } from '../../data/siteData';
import type { RouteHref } from '../../types/site';
import { Reveal } from '../ui/Reveal';
import { ButtonLink } from '../ui/ButtonLink';
import styles from './EnquiryCta.module.css';

interface EnquiryCtaProps {
  onNavigate: (href: RouteHref) => void;
  /** Overridable so a page can own an unambiguous `aria-labelledby` target. */
  headingId?: string;
}

/** Green enquiry band that closes a page: send a drawing or call the hotline. */
export function EnquiryCta({ onNavigate, headingId = 'enquiry-cta-title' }: EnquiryCtaProps) {
  return (
    <section className={styles.section} aria-labelledby={headingId}>
      <div className="container">
        <Reveal className={styles.inner}>
          <div>
            <h2 id={headingId} className={styles.title}>Có bản vẽ hoặc hạng mục cần gia công?</h2>
            <p className={styles.copy}>
              Gửi kèm kích thước, vật liệu mong muốn hoặc hình ảnh hiện trạng để Tân Hoàng Phát phản hồi phương án và tiến độ.
            </p>
          </div>
          <div className={styles.actions}>
            <ButtonLink href="/lien-he" variant="light" onNavigate={onNavigate}>Gửi yêu cầu</ButtonLink>
            <a className={styles.phone} href={`tel:${companyProfile.phone}`}>
              Hotline {companyProfile.phone}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
