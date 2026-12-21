import { ui } from '../../i18n/ui';
import { useLanguage } from '../../i18n/useLanguage';
import styles from './Footer.module.css';

interface FooterProps {
  readonly ownerName: string;
}

/** Rodapé com direitos e a tecnologia usada no site. */
export function Footer({ ownerName }: FooterProps) {
  const { t } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <p className={styles.inner}>
        © {year} {ownerName}. {t(ui.footer.builtWith)}
      </p>
    </footer>
  );
}
