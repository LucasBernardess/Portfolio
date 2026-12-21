import type { CSSProperties } from 'react';
import type { RankedSearch } from '../../types/content';
import { ui } from '../../i18n/ui';
import { useLanguage } from '../../i18n/useLanguage';
import { HighlightedText } from '../ui/HighlightedText';
import { Icon } from '../ui/Icon';
import styles from './RankedResults.module.css';

interface RankedResultsProps {
  readonly search: RankedSearch;
}

/**
 * Painel no formato de página de resultados: uma consulta e, abaixo dela,
 * os destaques da trajetória ordenados por relevância, com os termos
 * buscados marcados nos trechos.
 */
export function RankedResults({ search }: RankedResultsProps) {
  const { t, locale } = useLanguage();
  const query = t(search.query);

  // Ordena pela relevância, como um ranking de verdade, sem depender da ordem dos dados.
  const rankedResults = [...search.results].sort((a, b) => b.score - a.score);
  const scoreFormat = new Intl.NumberFormat(locale === 'pt' ? 'pt-BR' : 'en-US', {
    minimumFractionDigits: 2,
  });
  const stems = t(search.highlightStems);

  return (
    <div role="region" aria-label={t(ui.highlights.searchRegion)} className={styles.panel}>
      <p className={styles.queryBar}>
        <Icon name="search" size={22} className={styles.searchIcon} />
        <span className="visually-hidden">{t(ui.highlights.queryLabel)}: </span>
        <span className={styles.query}>{query}</span>
      </p>

      <div className={styles.results}>
        <p className={styles.caption}>{t(ui.highlights.resultsCaption)(rankedResults.length)}</p>

        <ol role="list" className={styles.list}>
          {rankedResults.map((result, index) => {
            const score = scoreFormat.format(result.score);
            // Variável CSS com a relevância, usada na largura da barra.
            const style = { '--score': result.score } as CSSProperties;

            return (
              <li key={result.id} className={styles.item} style={style}>
                <span className={styles.rank} aria-hidden="true">
                  {index + 1}
                </span>
                <div className={styles.body}>
                  <p className={styles.path}>
                    {t(result.path).map((step, stepIndex) => (
                      <span key={step} className={styles.pathStep}>
                        {stepIndex > 0 && <span aria-hidden="true"> › </span>}
                        {step}
                      </span>
                    ))}
                  </p>
                  <a href={result.href} className={styles.title}>
                    {t(result.title)}
                  </a>
                  <p className={styles.snippet}>
                    <HighlightedText text={t(result.snippet)} stems={stems} />
                  </p>
                </div>
                <span className={styles.score}>
                  <span className="visually-hidden">{t(ui.highlights.scoreLabel)(score)}</span>
                  <span aria-hidden="true" className={styles.scoreValue}>
                    {score}
                  </span>
                  <span aria-hidden="true" className={styles.scoreBar} />
                </span>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
