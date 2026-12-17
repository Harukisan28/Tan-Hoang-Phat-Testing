import { Fragment } from 'react';
import type { ReactNode } from 'react';
import type { RouteHref } from '../../types/site';
import { siteHref } from '../../utils/routing';
import { ButtonLink } from '../ui/ButtonLink';
import styles from './PageHero.module.css';

interface PageHeroProps {
  /** Omit the title when the page already renders its own heading further down. */
  title?: string;
  description?: string;
  currentLabel: string;
  /** Extra breadcrumb steps shown between "Trang chủ" and the current label. */
  parents?: { label: string; href: RouteHref }[];
  onNavigate: (href: RouteHref) => void;
  className?: string;
  children?: ReactNode;
}

export function PageHero({
  title,
  description,
  currentLabel,
  parents,
  onNavigate,
  className = '',
  children,
}: PageHeroProps) {
  const hasIntro = Boolean(title || description || children);

  return (
    <section className={`${styles.hero} ${className}`.trim()}>
      <div className="container">
        <div className={styles.breadcrumb} aria-label="Đường dẫn trang">
          <ButtonLink href="/" variant="outline" size="small" onNavigate={onNavigate}>
            Trang chủ
          </ButtonLink>
          <span className={styles.separator} aria-hidden="true">/</span>
          {parents?.map((parent) => (
            <Fragment key={parent.href}>
              <a
                className={styles.breadcrumbLink}
                href={siteHref(parent.href)}
                onClick={(event) => {
                  event.preventDefault();
                  onNavigate(parent.href);
                }}
              >
                {parent.label}
              </a>
              <span className={styles.separator} aria-hidden="true">/</span>
            </Fragment>
          ))}
          <span className={styles.current}>{currentLabel}</span>
        </div>
        {hasIntro && (
          <div className={styles.inner}>
            <div>
              {title && <h1 className="page-title">{title}</h1>}
              {description && <p className="lead">{description}</p>}
            </div>
            {children && <div className={styles.aside}>{children}</div>}
          </div>
        )}
      </div>
    </section>
  );
}
