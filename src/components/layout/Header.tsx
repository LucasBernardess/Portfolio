import { useEffect, useMemo, useState } from 'react';
import type { NavItem } from '../../types/content';
import { useActiveSection } from '../../hooks/useActiveSection';
import { ui } from '../../i18n/ui';
import { useLanguage } from '../../i18n/useLanguage';
import { cx } from '../../utils/cx';
import { Icon } from '../ui/Icon';
import { LanguageSwitcher } from './LanguageSwitcher';
import { ThemeToggle } from './ThemeToggle';
import styles from './Header.module.css';

interface HeaderProps {
  readonly brandName: string;
  readonly items: readonly NavItem[];
  /** `id` do elemento principal, alvo do link "pular para o conteúdo". */
  readonly mainContentId: string;
}

const MENU_ID = 'menu-principal';

/**
 * Cabeçalho fixo com o nome, o menu de seções e as preferências (tema e
 * idioma). Em telas estreitas, o menu vira uma lista recolhível.
 */
export function Header({ brandName, items, mainContentId }: HeaderProps) {
  const { t } = useLanguage();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const sectionIds = useMemo(() => items.map((item) => item.id), [items]);
  const activeSectionId = useActiveSection(sectionIds);

  // Fecha o menu com Esc, como se espera de qualquer painel aberto.
  useEffect(() => {
    if (!isMenuOpen) return;
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') setIsMenuOpen(false);
    }
    document.addEventListener('keydown', closeOnEscape);
    return () => document.removeEventListener('keydown', closeOnEscape);
  }, [isMenuOpen]);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className={styles.header}>
      <a className={styles.skipLink} href={`#${mainContentId}`}>
        {t(ui.header.skipToContent)}
      </a>

      <div className={styles.inner}>
        <a href="#inicio" className={styles.brand} aria-label={`${brandName}, ${t(ui.header.homeLink)}`}>
          {brandName}
        </a>

        <button
          type="button"
          className={styles.menuButton}
          aria-expanded={isMenuOpen}
          aria-controls={MENU_ID}
          aria-label={t(isMenuOpen ? ui.header.closeMenu : ui.header.openMenu)}
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          <Icon name={isMenuOpen ? 'close' : 'menu'} />
          <span aria-hidden="true" className={styles.menuText}>
            {t(ui.header.menu)}
          </span>
        </button>

        <nav
          id={MENU_ID}
          aria-label={t(ui.header.mainNavigation)}
          className={cx(styles.nav, isMenuOpen && styles.navOpen)}
        >
          <ul role="list" className={styles.navList}>
            {items.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={styles.navLink}
                  aria-current={activeSectionId === item.id ? 'true' : undefined}
                  onClick={closeMenu}
                >
                  {t(item.label)}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.preferences}>
          <ThemeToggle />
          <LanguageSwitcher />
        </div>
      </div>
    </header>
  );
}
