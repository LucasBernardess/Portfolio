import type { CSSProperties } from 'react';
import styles from './visuals.module.css';

/** Larguras das barras de um ranking ilustrativo, da posição 1 à 3. */
const RANKING_WIDTHS = ['94%', '72%', '54%'] as const;

/**
 * Lista ranqueada esquemática (posição e barra de relevância decrescente).
 * É o resultado comum à busca e à recomendação nas ilustrações de pesquisa.
 */
export function RankingSketch() {
  return (
    <ol className={styles.rankSketch}>
      {RANKING_WIDTHS.map((width, index) => (
        <li key={width}>
          <span className={styles.rankNumber}>{index + 1}</span>
          <span className={styles.rankBar} style={{ '--bar-width': width } as CSSProperties} />
        </li>
      ))}
    </ol>
  );
}
