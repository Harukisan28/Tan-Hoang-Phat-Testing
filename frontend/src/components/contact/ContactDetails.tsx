import { Factory, Globe2, Mail, MapPin, PhoneCall } from 'lucide-react';
import { companyProfile } from '../../data/siteData';
import { displayUrl } from '../../utils/format';
import styles from './ContactDetails.module.css';

export function ContactDetails() {
  return (
    <div className={styles.details}>
      <div className={styles.intro}>
        <p className="eyebrow">Kết nối trực tiếp</p>
        <h2>Hãy kể chúng tôi nghe về nhu cầu của bạn.</h2>
        <p className={styles.copy}>Dù là một chi tiết cần gia công, một hệ thống inox hay một hạng mục cần thi công, đội ngũ Tân Hoàng Phát sẵn sàng lắng nghe.</p>
      </div>
      <ul>
        <li><span><PhoneCall aria-hidden="true" size={19} /></span><div><small>Điện thoại</small><a href={`tel:${companyProfile.phone}`}>{companyProfile.phone}</a></div></li>
        <li><span><Mail aria-hidden="true" size={19} /></span><div><small>Email</small><a href={`mailto:${companyProfile.email}`}>{companyProfile.email}</a></div></li>
        <li><span><Globe2 aria-hidden="true" size={19} /></span><div><small>Website</small><a href={companyProfile.website} target="_blank" rel="noreferrer">{displayUrl(companyProfile.website)}</a></div></li>
        <li><span><MapPin aria-hidden="true" size={19} /></span><div><small>Địa chỉ</small><p>{companyProfile.address}</p></div></li>
        <li><span><Factory aria-hidden="true" size={19} /></span><div><small>Xưởng sản xuất</small><p>{companyProfile.workshop}</p></div></li>
      </ul>
    </div>
  );
}
