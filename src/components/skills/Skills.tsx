import type { SkillGroup } from '../../types/content';
import { ui } from '../../i18n/ui';
import { useLanguage } from '../../i18n/useLanguage';
import { Section } from '../layout/Section';
import { TechLogo } from './TechLogo';
import styles from './Skills.module.css';

interface SkillsProps {
  readonly id: string;
  readonly groups: readonly SkillGroup[];
}

/**
 * Habilidades em painéis que abrem e fecham (`<details>`), começando abertos.
 * Tecnologias aparecem com logotipo e nome; áreas e práticas, como etiquetas.
 */
export function Skills({ id, groups }: SkillsProps) {
  const { t } = useLanguage();

  return (
    <Section id={id} title={t(ui.skills.title)} intro={t(ui.skills.intro)}>
      <div className={styles.grid}>
        {groups.map((group) => (
          <details key={group.id} className={styles.group} open>
            <summary className={styles.summary}>
              <h3 className={styles.groupTitle}>{t(group.title)}</h3>
              <span className={styles.toggle} aria-hidden="true" />
            </summary>
            <ul role="list" className={styles.skills}>
              {group.skills.map((skill) => {
                const name = t(skill.name);
                return skill.logo ? (
                  <li key={name} className={styles.tech}>
                    <TechLogo name={skill.logo} className={styles.logo} />
                    <span className={styles.techName}>{name}</span>
                  </li>
                ) : (
                  <li key={name} className={styles.practice}>
                    {name}
                  </li>
                );
              })}
            </ul>
          </details>
        ))}
      </div>
    </Section>
  );
}
