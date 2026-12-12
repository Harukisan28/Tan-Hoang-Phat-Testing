import { ArrowRight } from 'lucide-react';
import { companyIntro, companyProfile, serviceAreas } from '../data/siteData';
import type { RouteHref } from '../types/site';
import { siteAsset, siteHref } from '../utils/routing';
import { Reveal } from '../components/ui/Reveal';
import { ButtonLink } from '../components/ui/ButtonLink';
import { ServiceCard } from '../components/cards/ServiceCard';
import { HeroBannerCarousel } from '../components/home/HeroBannerCarousel';
import { PillarCards } from '../components/home/PillarCards';
import { ProofStrip } from '../components/home/ProofStrip';
import styles from './HomePage.module.css';

interface HomePageProps {
  onNavigate: (href: RouteHref) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const goTo = (href: RouteHref) => (event: { preventDefault: () => void }) => {
    event.preventDefault();
    onNavigate(href);
  };

  return (
    <>
      <HeroBannerCarousel />

      <section className={styles.introSection} aria-labelledby="intro-title">
        <div className="container">
          <div className={styles.introGrid}>
            <Reveal className={styles.introCopy}>
              <p className="eyebrow">{companyIntro.eyebrow}</p>
              <h2 id="intro-title" className={styles.introTitle}>{companyIntro.title}</h2>
              {companyIntro.paragraphs.map((paragraph) => (
                <p className={styles.introParagraph} key={paragraph}>{paragraph}</p>
              ))}
            </Reveal>

            <Reveal delay={140} className={styles.introMedia}>
              <figure>
                <img src={siteAsset(companyIntro.imageUrl)} alt={companyIntro.imageAlt} loading="eager" decoding="async" />
                <figcaption>
                  <span>Xưởng sản xuất</span>
                  {companyProfile.workshop}
                </figcaption>
              </figure>
            </Reveal>
          </div>
        </div>
      </section>

      <section className={`${styles.areasSection} section`} aria-labelledby="business-areas-title">
        <div className="container">
          <Reveal>
            <div className={styles.areasHeader}>
              <div>
                <h2 id="business-areas-title" className={styles.areasHeading}>Lĩnh vực kinh doanh</h2>
                <p className="lead">
                  Tân Hoàng Phát triển khai năm nhóm công việc, từ gia công chi tiết tại xưởng đến lắp đặt hoàn thiện tại công trình.
                </p>
              </div>
              <a className={styles.areasLink} href={siteHref('/san-pham')} onClick={goTo('/san-pham')}>
                Sản phẩm theo từng nhóm
                <ArrowRight aria-hidden="true" size={17} />
              </a>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div className={styles.areaRail}>
              {serviceAreas.map((service) => <ServiceCard key={service.slug} service={service} />)}
            </div>
          </Reveal>
        </div>
      </section>

      <section className={`${styles.directionSection} section`} aria-label="Tầm nhìn, sứ mệnh và giá trị cốt lõi">
        <div className="container">
          <PillarCards />
        </div>
      </section>

      <ProofStrip />

      <section className={styles.ctaSection} aria-labelledby="home-cta-title">
        <div className="container">
          <Reveal className={styles.ctaInner}>
            <div>
              <h2 id="home-cta-title" className={styles.ctaTitle}>Có bản vẽ hoặc hạng mục cần gia công?</h2>
              <p className={styles.ctaCopy}>
                Gửi kèm kích thước, vật liệu mong muốn hoặc hình ảnh hiện trạng để Tân Hoàng Phát phản hồi phương án và tiến độ.
              </p>
            </div>
            <div className={styles.ctaActions}>
              <ButtonLink href="/lien-he" variant="light" onNavigate={onNavigate}>Gửi yêu cầu</ButtonLink>
              <a className={styles.ctaPhone} href={`tel:${companyProfile.phone}`}>
                Hotline {companyProfile.phone}
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <p className={styles.screenReaderNote}>{companyProfile.name} — {companyProfile.tagline}</p>
    </>
  );
}
