import type { Profile, ProfileFact, RankedSearch } from '../../types/content';
import { ui } from '../../i18n/ui';
import { useLanguage } from '../../i18n/useLanguage';
import { RankedResults } from '../highlights/RankedResults';
import { Section } from '../layout/Section';
import { Icon } from '../ui/Icon';
import styles from './About.module.css';

interface AboutProps {
  readonly id: string;
  readonly profile: Profile;
  readonly facts: readonly ProfileFact[];
  /** Destaques da trajetória, exibidos como resultados de busca. */
  readonly highlights: RankedSearch;
}

/** Resumo profissional, fatos rápidos e os destaques em forma de busca. */
export function About({ id, profile, facts, highlights }: AboutProps) {
  const { t } = useLanguage();

  return (
    <Section id={id} title={t(ui.about.title)}>
      <div className={styles.layout}>
        <div className={styles.story}>
          <div className={styles.summary}>
            {t(profile.summary).map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <dl className={styles.facts}>
            {facts.map((fact) => (
              <div key={fact.label.pt} className={styles.fact}>
                <dt className={styles.factLabel}>{t(fact.label)}</dt>
                <dd className={styles.factValue}>{t(fact.value)}</dd>
              </div>
            ))}
          </dl>

          <a href={profile.resumePath} download className={styles.resumeLink}>
            <Icon name="download" size={18} />
            {t(ui.hero.downloadResume)}
          </a>
        </div>

        <RankedResults search={highlights} />
      </div>
    </Section>
  );
}
