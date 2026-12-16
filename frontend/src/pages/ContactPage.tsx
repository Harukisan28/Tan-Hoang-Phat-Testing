import { useMemo } from 'react';
import { Star } from 'lucide-react';
import type { InoxProduct, RouteHref } from '../types/site';
import { groupProductsByCategory } from '../data/productCatalog';
import { contactIntro } from '../data/siteData';
import { ContactDetails } from '../components/contact/ContactDetails';
import { ContactInquiryForm } from '../components/contact/ContactInquiryForm';
import { PageHero } from '../components/sections/PageHero';
import { siteAsset } from '../utils/routing';
import styles from './ContactPage.module.css';

/** Shown when the catalogue is still loading or the sheet has no categories yet. */
const fallbackInterests = ['Sản phẩm inox', 'Gia công cơ khí', 'Thi công – lắp đặt', 'Vật tư cơ khí'];

interface ContactPageProps {
  products: InoxProduct[];
  onNavigate: (href: RouteHref) => void;
}

export function ContactPage({ products, onNavigate }: ContactPageProps) {
  const interestOptions = useMemo(() => {
    const categories = groupProductsByCategory(products).map((category) => category.category);
    return categories.length > 0 ? categories : fallbackInterests;
  }, [products]);

  return (
    <>
      <PageHero currentLabel="Liên hệ" onNavigate={onNavigate} className={styles.breadcrumbOnly} />

      <section className={styles.contact}>
        <div className="container">
          <div className={styles.layout}>
            <aside className={styles.aside}>
              <div className={styles.collage}>
                <figure className={styles.collageMain}>
                  <img src={siteAsset(contactIntro.images.primary.src)} alt={contactIntro.images.primary.alt} />
                </figure>
                {contactIntro.images.secondary.map((image) => (
                  <figure key={image.src} className={styles.collageTile}>
                    <img src={image.src} alt={image.alt} loading="lazy" />
                  </figure>
                ))}
              </div>

              <div className={styles.notes}>
                <h2>{contactIntro.notesTitle}</h2>
                <ul>
                  {contactIntro.notes.map((note) => (
                    <li key={note}>
                      <Star aria-hidden="true" size={15} />
                      <p>{note}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>

            <ContactInquiryForm interestOptions={interestOptions} />
          </div>
        </div>
      </section>

      <section className={styles.detailsSection}>
        <div className="container">
          <ContactDetails />
        </div>
      </section>
    </>
  );
}
