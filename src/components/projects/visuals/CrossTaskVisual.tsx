import { useLanguage } from '../../../i18n/useLanguage';
import { cx } from '../../../utils/cx';
import { Icon } from '../../ui/Icon';
import type { VisualOf } from './ProjectVisual';
import { RankingSketch } from './RankingSketch';
import styles from './visuals.module.css';

/**
 * Ilustração do "Tudo é Ranking!": a busca em cima e a recomendação embaixo,
 * as duas produzindo um ranking. No meio, as adaptações do artigo: o
 * Tag-Query junta as tags do histórico do usuário numa consulta (as mesmas
 * etiquetas aparecem nos dois cartões) e o Query-as-User faz o caminho inverso.
 */
export function CrossTaskVisual({ visual }: { visual: VisualOf<'crossTask'> }) {
  const { t } = useLanguage();
  const tags = t(visual.historyTags);

  return (
    <div className={cx(styles.visual, styles.research)} aria-hidden="true">
      <div className={styles.crossTask}>
        <div className={styles.taskCard}>
          <p className={styles.taskTitle}>
            <Icon name="search" size={16} />
            {t(visual.search)}
          </p>
          {/* A consulta é feita das tags do histórico, como no Tag-Query. */}
          <p className={styles.searchBox}>
            {tags.map((tag) => (
              <span key={tag} className={styles.tag}>
                {tag}
              </span>
            ))}
          </p>
          <RankingSketch />
        </div>

        <div className={styles.adaptations}>
          <p className={styles.adaptation}>
            <Icon name="arrowUp" size={22} className={styles.adaptationArrow} />
            <span>
              <strong>{visual.toSearch.name}</strong>
              {t(visual.toSearch.caption)}
            </span>
          </p>
          <p className={styles.adaptation}>
            <Icon name="arrowDown" size={22} className={styles.adaptationArrow} />
            <span>
              <strong>{visual.toRecommendation.name}</strong>
              {t(visual.toRecommendation.caption)}
            </span>
          </p>
        </div>

        <div className={styles.taskCard}>
          <p className={styles.taskTitle}>
            <Icon name="user" size={16} />
            {t(visual.recommendation)}
          </p>
          <p className={styles.history}>
            <span className={styles.historyLabel}>{t(visual.historyLabel)}</span>
            {tags.map((tag) => (
              <span key={tag} className={styles.tag}>
                {tag}
              </span>
            ))}
          </p>
          <RankingSketch />
        </div>
      </div>
    </div>
  );
}
