import { serviceAreas } from '../../data/siteData';
import { Reveal } from '../ui/Reveal';
import { ServiceCard } from '../cards/ServiceCard';
import styles from './BusinessAreasSection.module.css';

interface BusinessAreasSectionProps {
  /** Overridable so a page can own an unambiguous `aria-labelledby` target. */
  headingId?: string;
}

const areasLead =
  'Tân Hoàng Phát triển khai năm nhóm công việc, từ gia công chi tiết tại xưởng đến lắp đặt hoàn thiện tại công trình.';

/** The five business areas as images with their name and short description. */
export function BusinessAreasSection({
  headingId = 'business-areas-title',
}: BusinessAreasSectionProps) {
  return (
    <section className={`${styles.section} section`} aria-labelledby={headingId}>
      <div className="container">
        <Reveal>
          <div className={styles.header}>
            <div>
              <h2 id={headingId} className={styles.heading}>Lĩnh vực kinh doanh</h2>
              <p className="lead">{areasLead}</p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div className={styles.rail}>
            {serviceAreas.map((service) => <ServiceCard key={service.slug} service={service} />)}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
