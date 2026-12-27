import { productionSteps } from '../../data/processSteps';
import { ProcessHeading } from '../ui/ProcessHeading';
import { Reveal } from '../ui/Reveal';
import styles from './ProductionProcess.module.css';

interface ProductionProcessProps {
  /** Overridable so the page owns an unambiguous `aria-labelledby` target. */
  headingId?: string;
}

/**
 * The eight production steps as alternating orange and blue ribbons standing on
 * a dashed rail, each with its two-digit order badge.
 */
export function ProductionProcess({ headingId = 'production-process-title' }: ProductionProcessProps) {
  return (
    <section className={`${styles.section} section`} aria-labelledby={headingId}>
      <div className="container">
        <Reveal>
          <ProcessHeading id={headingId}>Quy trình sản xuất</ProcessHeading>
        </Reveal>

        <Reveal delay={120}>
          <ol className={styles.track}>
            {productionSteps.map((step, index) => (
              <li
                key={step.title}
                className={styles.step}
                data-tone={index % 2 === 0 ? 'orange' : 'blue'}
              >
                <span className={styles.ribbon}>
                  <span className={styles.ribbonText}>{step.title}</span>
                </span>
                <span className={styles.marker} aria-hidden="true">
                  <span className={styles.index}>{String(index + 1).padStart(2, '0')}</span>
                </span>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}
