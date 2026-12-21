import { useLanguage } from '../../../i18n/useLanguage';
import type { VisualOf } from './ProjectVisual';
import styles from './visuals.module.css';

/** Ilustração de site: janela de navegador com o título e os planos. */
export function WebsiteVisual({ visual }: { visual: VisualOf<'website'> }) {
  const { t } = useLanguage();

  return (
    <div className={`${styles.visual} ${styles.website}`} aria-hidden="true">
      <div className={styles.browser}>
        <div className={styles.browserBar}>
          <span className={styles.browserDots}>
            <span />
            <span />
            <span />
          </span>
          <span className={styles.browserAddress}>{visual.domain}</span>
        </div>
        <div className={styles.browserPage}>
          <p className={styles.siteHeadline}>{t(visual.headline)}</p>
          <ul className={styles.sitePlans}>
            {t(visual.plans).map((plan) => (
              <li key={plan}>{plan}</li>
            ))}
          </ul>
          <span className={styles.siteCta}>{t(visual.cta)}</span>
        </div>
      </div>
    </div>
  );
}
