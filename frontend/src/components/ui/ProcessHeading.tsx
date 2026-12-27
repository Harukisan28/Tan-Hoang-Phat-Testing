import type { ReactNode } from 'react';
import { Cog } from 'lucide-react';
import styles from './ProcessHeading.module.css';

interface ProcessHeadingProps {
  /** Target for the section's `aria-labelledby`. */
  id: string;
  children: ReactNode;
}

/**
 * The centred title shared by the two process diagrams, with the small gear
 * rule the brochure prints between them and the steps.
 */
export function ProcessHeading({ id, children }: ProcessHeadingProps) {
  return (
    <div className={styles.block}>
      <h2 id={id} className={styles.heading}>{children}</h2>
      <span className={styles.ornament} aria-hidden="true">
        <span className={styles.rule} />
        <Cog className={styles.gear} size={18} strokeWidth={2.2} />
        <span className={styles.rule} />
      </span>
    </div>
  );
}
