import { companyIntro, companyProfile } from '../data/siteData';
import type { RouteHref } from '../types/site';
import { siteAsset } from '../utils/routing';
import { Reveal } from '../components/ui/Reveal';
import { PillarCards } from '../components/home/PillarCards';
import { ProofStrip } from '../components/home/ProofStrip';
import { BusinessAreasSection } from '../components/sections/BusinessAreasSection';
import { EnquiryCta } from '../components/sections/EnquiryCta';
import { PageHero } from '../components/sections/PageHero';
import { ProductionProcess } from '../components/sections/ProductionProcess';
import { SalesProcess } from '../components/sections/SalesProcess';
import styles from './IntroductionPage.module.css';

interface IntroductionPageProps {
  onNavigate: (href: RouteHref) => void;
}

/**
 * The company introduction: the workshop photo at banner width, the letter
 * running the full banner width, the five business areas, the production and
 * sales flows, the vision / mission / values cards, the working principles and
 * the enquiry call to action.
 */
export function IntroductionPage({ onNavigate }: IntroductionPageProps) {
  const [greeting, ...letterParagraphs] = companyIntro.paragraphs;

  return (
    <>
      {/* Breadcrumb only; the letter speaks for the page. */}
      <PageHero currentLabel="Giới thiệu" onNavigate={onNavigate} className={styles.hero} />

      <figure className={styles.factoryFrame}>
        <img
          src={siteAsset(companyIntro.imageUrl)}
          alt={companyIntro.imageAlt}
          width={1912}
          height={823}
          fetchPriority="high"
          decoding="async"
        />
      </figure>

      <section className={styles.introSection} aria-labelledby="intro-title">
        <div className="container">
          <h1 id="intro-title" className="sr-only">Giới thiệu</h1>

          <Reveal className={styles.introLetter}>
            <p className="eyebrow">{companyIntro.eyebrow}</p>
            <p className={styles.introGreeting}>{greeting}</p>
            <div className={styles.introBody}>
              {letterParagraphs.map((paragraph) => (
                <p className={styles.introParagraph} key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <BusinessAreasSection onNavigate={onNavigate} headingId="intro-areas-title" />

      <ProductionProcess headingId="intro-production-title" />

      <SalesProcess headingId="intro-sales-title" />

      <section className={`${styles.directionSection} section`} aria-label="Tầm nhìn, sứ mệnh và giá trị cốt lõi">
        <div className="container">
          <PillarCards />
        </div>
      </section>

      <ProofStrip />

      <EnquiryCta onNavigate={onNavigate} headingId="intro-cta-title" />

      <p className={styles.screenReaderNote}>{companyProfile.name} — {companyProfile.tagline}</p>
    </>
  );
}
