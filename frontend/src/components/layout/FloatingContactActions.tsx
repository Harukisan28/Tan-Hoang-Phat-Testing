import { PhoneCall } from 'lucide-react';
import { companyProfile } from '../../data/siteData';
import { ZaloMark } from '../ui/ZaloMark';
import styles from './FloatingContactActions.module.css';

/**
 * Icon-only shortcuts to the hotline and Zalo. The labels live in `aria-label`
 * and `title` so the buttons stay compact over the page content.
 */
export function FloatingContactActions() {
  return (
    <nav className={styles.actions} aria-label="Liên hệ nhanh">
      <a
        className={`${styles.action} ${styles.call}`}
        href={`tel:${companyProfile.phone}`}
        aria-label={`Gọi ${companyProfile.phone}, mở trình quay số`}
        title={`Gọi ${companyProfile.phone}`}
      >
        <PhoneCall aria-hidden="true" size={20} strokeWidth={2} />
      </a>
      <a
        className={`${styles.action} ${styles.zalo}`}
        href={`https://zalo.me/${companyProfile.phone}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Nhắn Zalo qua số ${companyProfile.phone}, mở trong tab mới`}
        title={`Nhắn Zalo ${companyProfile.phone}`}
      >
        <ZaloMark className={styles.zaloMark} />
      </a>
    </nav>
  );
}
