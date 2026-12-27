import {
  Handshake,
  HeartHandshake,
  MessagesSquare,
  NotebookPen,
  Presentation,
  ReceiptText,
  UserSearch,
} from 'lucide-react';
import { salesSteps } from '../../data/processSteps';
import type { SalesStepIcon } from '../../types/site';
import { ProcessHeading } from '../ui/ProcessHeading';
import { Reveal } from '../ui/Reveal';
import styles from './SalesProcess.module.css';

interface SalesProcessProps {
  headingId?: string;
}

const icons: Record<SalesStepIcon, typeof NotebookPen> = {
  documents: NotebookPen,
  prospect: UserSearch,
  approach: MessagesSquare,
  presentation: Presentation,
  quote: ReceiptText,
  close: Handshake,
  care: HeartHandshake,
};

/** The seven sales steps as interlocking green panels, each with its own icon. */
export function SalesProcess({ headingId = 'sales-process-title' }: SalesProcessProps) {
  return (
    <section className={`${styles.section} section`} aria-labelledby={headingId}>
      <div className="container">
        <Reveal>
          <ProcessHeading id={headingId}>Quy trình bán hàng tại Tân Hoàng Phát</ProcessHeading>
        </Reveal>

        <Reveal delay={120}>
          <ol className={styles.chain}>
            {salesSteps.map((step) => {
              const Icon = icons[step.icon];
              return (
                <li className={styles.step} key={step.step}>
                  <span className={styles.panel}>
                    <Icon className={styles.icon} aria-hidden="true" strokeWidth={1.6} />
                    <span className={styles.copy}>
                      <span className={styles.label}>{step.step}</span>
                      <span className={styles.title}>{step.title}</span>
                    </span>
                  </span>
                </li>
              );
            })}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}
