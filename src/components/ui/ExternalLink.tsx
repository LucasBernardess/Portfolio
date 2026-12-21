import type { AnchorHTMLAttributes, ReactNode } from 'react';
import { ui } from '../../i18n/ui';
import { useLanguage } from '../../i18n/useLanguage';
import { cx } from '../../utils/cx';
import styles from './ExternalLink.module.css';

interface ExternalLinkProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'target' | 'rel'> {
  readonly href: string;
  readonly children: ReactNode;
}

/**
 * Link para outro site: abre em nova aba com `rel` seguro e avisa leitores de
 * tela sobre a nova aba. Links já visitados ficam roxos, como numa busca.
 */
export function ExternalLink({ href, children, className, ...rest }: ExternalLinkProps) {
  const { t } = useLanguage();

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cx(styles.link, className)}
      {...rest}
    >
      {children}
      <span className="visually-hidden"> {t(ui.externalLink.opensInNewTab)}</span>
    </a>
  );
}
