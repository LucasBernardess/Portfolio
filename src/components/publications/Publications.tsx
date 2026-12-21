import { Fragment } from 'react';
import type { Publication } from '../../types/content';
import { ui } from '../../i18n/ui';
import { useLanguage } from '../../i18n/useLanguage';
import { Section } from '../layout/Section';
import { ExternalLink } from '../ui/ExternalLink';
import styles from './Publications.module.css';

interface PublicationsProps {
  readonly id: string;
  readonly publications: readonly Publication[];
  /** Nome do dono do portfólio, destacado na lista de autores. */
  readonly ownerName: string;
}

/** Lista de publicações em formato de referência bibliográfica. */
export function Publications({ id, publications, ownerName }: PublicationsProps) {
  const { t } = useLanguage();

  return (
    <Section id={id} title={t(ui.publications.title)}>
      <ol role="list" className={styles.list}>
        {publications.map((publication) => (
          <li key={publication.id} className={styles.item}>
            <p className={styles.yearAndType}>
              <span className={styles.year}>{publication.year}</span>
              <span className={styles.type}>{t(publication.type)}</span>
            </p>
            <div className={styles.reference}>
              <h3 className={styles.title}>{publication.title}</h3>
              <p className={styles.authors}>
                {publication.authors.map((author, index) => (
                  <Fragment key={author}>
                    {index > 0 && ', '}
                    {author === ownerName ? <strong>{author}</strong> : author}
                  </Fragment>
                ))}
              </p>
              <p className={styles.venue}>{t(publication.venue)}</p>
              <ExternalLink href={publication.link.href} className={styles.link}>
                {t(publication.link.label)}
              </ExternalLink>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
