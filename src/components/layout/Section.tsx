import type { ReactNode } from 'react';
import { cx } from '../../utils/cx';
import styles from './Section.module.css';

interface SectionProps {
  /** `id` usado pelo menu e pelos links internos. */
  readonly id: string;
  readonly title: string;
  /** Frase opcional logo abaixo do título. */
  readonly intro?: string;
  readonly className?: string;
  readonly children: ReactNode;
}

/**
 * Estrutura comum das seções: região rotulada pelo próprio título,
 * largura máxima e espaçamento vertical consistentes.
 */
export function Section({ id, title, intro, className, children }: SectionProps) {
  const headingId = `${id}-titulo`;

  return (
    <section id={id} aria-labelledby={headingId} className={cx(styles.section, className)}>
      <div className={styles.inner}>
        <header className={styles.header}>
          <h2 id={headingId} className={styles.title}>
            {title}
          </h2>
          {intro && <p className={styles.intro}>{intro}</p>}
        </header>
        {children}
      </div>
    </section>
  );
}
