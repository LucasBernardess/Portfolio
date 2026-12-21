import { useLanguage } from '../../../i18n/useLanguage';
import type { VisualOf } from './ProjectVisual';
import { decorativePattern } from './decorativePattern';
import styles from './visuals.module.css';

/** Lado da grade do "QR Code" decorativo. */
const QR_SIZE = 9;

/** Ilustração de app: celular com o logo e um ingresso com QR Code. */
export function AppVisual({ visual }: { visual: VisualOf<'app'> }) {
  const { t } = useLanguage();
  const cells = decorativePattern(visual.logoSrc, QR_SIZE * QR_SIZE);

  return (
    <div className={`${styles.visual} ${styles.app}`}>
      <div className={styles.phone}>
        <span className={styles.phoneNotch} aria-hidden="true" />
        <img src={visual.logoSrc} alt={t(visual.logoAlt)} className={styles.appLogo} />
      </div>

      <div className={styles.ticket} aria-hidden="true">
        <span className={styles.ticketLabel}>{t(visual.ticketLabel)}</span>
        <span className={styles.qr} style={{ gridTemplateColumns: `repeat(${QR_SIZE}, 1fr)` }}>
          {cells.map((filled, index) => (
            <span key={index} className={filled ? styles.qrOn : undefined} />
          ))}
        </span>
      </div>
    </div>
  );
}
