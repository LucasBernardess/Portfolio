import type { CSSProperties } from 'react';
import { useLanguage } from '../../../i18n/useLanguage';
import { cx } from '../../../utils/cx';
import { Icon } from '../../ui/Icon';
import type { VisualOf } from './ProjectVisual';
import { RankingSketch } from './RankingSketch';
import styles from './visuals.module.css';

/**
 * Ilustração do BR²IDGE como fluxo único: um arquivo de configuração passa
 * pelas etapas do framework e se divide em dois rankings, um de busca e um de
 * recomendação, que voltam a se juntar na avaliação com as mesmas métricas.
 * Os traços entre as peças são desenhados em CSS (`.connector`, `.fork`, `.join`).
 */
export function PipelineVisual({ visual }: { visual: VisualOf<'pipeline'> }) {
  const { t } = useLanguage();
  const stageCount = { '--stage-count': visual.stages.length } as CSSProperties;

  return (
    <div className={cx(styles.visual, styles.research)} aria-hidden="true">
      <div className={styles.pipeline}>
        <p className={cx(styles.pipelineCard, styles.configFile)}>
          <Icon name="braces" size={16} className={styles.configIcon} />
          {visual.fileName}
        </p>
        <span className={styles.connector} />

        <ol className={styles.stages} style={stageCount}>
          {visual.stages.map((stage) => (
            <li key={stage}>
              <span className={styles.stageDot}>
                <Icon name="check" size={12} />
              </span>
              <span className={styles.stageName}>{stage}</span>
            </li>
          ))}
        </ol>

        <span className={styles.fork} />
        <div className={styles.outcomes}>
          <div className={styles.taskCard}>
            <p className={styles.taskTitle}>
              <Icon name="search" size={16} />
              {t(visual.search)}
            </p>
            <RankingSketch />
          </div>
          <div className={styles.taskCard}>
            <p className={styles.taskTitle}>
              <Icon name="user" size={16} />
              {t(visual.recommendation)}
            </p>
            <RankingSketch />
          </div>
        </div>
        <span className={styles.join} />

        <div className={cx(styles.pipelineCard, styles.evaluationCard)}>
          <p className={styles.metricList}>
            {visual.metrics.map((metric) => (
              <span key={metric} className={styles.tag}>
                {metric}
              </span>
            ))}
          </p>
          <p className={styles.metricsCaption}>{t(visual.metricsCaption)}</p>
        </div>
      </div>
    </div>
  );
}
