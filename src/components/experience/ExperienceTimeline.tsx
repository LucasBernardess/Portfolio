import type { Experience } from '../../types/content';
import { ui } from '../../i18n/ui';
import { useLanguage } from '../../i18n/useLanguage';
import { formatPeriod } from '../../utils/formatPeriod';
import { Section } from '../layout/Section';
import styles from './ExperienceTimeline.module.css';

interface ExperienceTimelineProps {
  readonly id: string;
  readonly experiences: readonly Experience[];
}

/** Linha do tempo das experiências, da mais recente para a mais antiga. */
export function ExperienceTimeline({ id, experiences }: ExperienceTimelineProps) {
  const { t, locale } = useLanguage();
  const presentLabel = t(ui.experience.present);

  return (
    <Section id={id} title={t(ui.experience.title)}>
      <ol role="list" className={styles.timeline}>
        {experiences.map((experience) => (
          <li key={experience.id} className={styles.entry}>
            <p className={styles.period}>
              {formatPeriod(experience.start, experience.end, locale, presentLabel)}
            </p>
            <div className={styles.content}>
              <h3 className={styles.role}>
                {t(experience.role)}
                {experience.organization && (
                  <span className={styles.organization}> {experience.organization}</span>
                )}
              </h3>
              <p className={styles.description}>{t(experience.description)}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
