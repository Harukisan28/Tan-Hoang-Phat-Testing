import { Cog, Eye, UsersRound } from 'lucide-react';
import { pillarCards } from '../../data/siteData';
import type { PillarIcon } from '../../types/site';
import { Reveal } from '../ui/Reveal';
import styles from './PillarCards.module.css';

const icons: Record<PillarIcon, typeof Eye> = {
  vision: Eye,
  mission: Cog,
  values: UsersRound,
};

/** Tầm nhìn, sứ mệnh and giá trị cốt lõi as three statements of equal weight. */
export function PillarCards() {
  return (
    <div className={styles.grid}>
      {pillarCards.map((pillar, index) => {
        const Icon = icons[pillar.icon];
        return (
          <Reveal as="article" key={pillar.title} className={styles.card} delay={index * 90}>
            <Icon className={styles.icon} aria-hidden="true" strokeWidth={1.3} />
            <h2 className={styles.title}>{pillar.title}</h2>
            <p className={styles.body}>{pillar.body}</p>
          </Reveal>
        );
      })}
    </div>
  );
}
