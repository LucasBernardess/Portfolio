import type { Project } from '../../types/content';
import { ui } from '../../i18n/ui';
import { useLanguage } from '../../i18n/useLanguage';
import { ExternalLink } from '../ui/ExternalLink';
import { Icon } from '../ui/Icon';
import { ProjectVisual } from './visuals/ProjectVisual';
import styles from './ProjectSlide.module.css';

interface ProjectSlideProps {
  readonly project: Project;
}

/**
 * Conteúdo de um slide: ilustração à esquerda e descrição à direita.
 * Não sabe nada sobre navegação; só apresenta um projeto.
 */
export function ProjectSlide({ project }: ProjectSlideProps) {
  const { t } = useLanguage();
  const headingId = `projeto-${project.id}-titulo`;
  const highlightsId = `projeto-${project.id}-destaques`;

  return (
    <article aria-labelledby={headingId} className={styles.slide}>
      <ProjectVisual visual={project.visual} />

      <div className={styles.details}>
        <p className={styles.meta}>
          <span className={styles.category}>{t(project.category)}</span>
          <span className={styles.context}>{t(project.context)}</span>
        </p>

        <h3 id={headingId} className={styles.title}>
          {project.title}
        </h3>
        <p className={styles.summary}>{t(project.summary)}</p>

        <h4 id={highlightsId} className={styles.subheading}>
          {t(project.highlightsHeading)}
        </h4>
        <ul aria-labelledby={highlightsId} className={styles.highlights}>
          {t(project.highlights).map((highlight) => (
            <li key={highlight}>{highlight}</li>
          ))}
        </ul>

        <ul role="list" aria-label={t(ui.projects.tags)} className={styles.tags}>
          {t(project.tags).map((tag) => (
            <li key={tag} className={styles.tag}>
              {tag}
            </li>
          ))}
        </ul>

        <div className={styles.links}>
          {project.links.map((link) => (
            <ExternalLink key={link.href} href={link.href} className={styles.link}>
              {t(link.label)}
              <Icon name="external" size={16} />
            </ExternalLink>
          ))}
        </div>
      </div>
    </article>
  );
}
