import type { Locale } from '../../types/content';
import { ui } from '../../i18n/ui';
import { useLanguage } from '../../i18n/useLanguage';
import { cx } from '../../utils/cx';
import styles from './LanguageSwitcher.module.css';

/** Idiomas oferecidos no seletor, com a sigla exibida no botão. */
const OPTIONS: readonly { locale: Locale; code: string }[] = [
  { locale: 'pt', code: 'PT' },
  { locale: 'en', code: 'EN' },
];

/** Par de botões para alternar entre português e inglês. */
export function LanguageSwitcher() {
  const { locale, setLocale, t } = useLanguage();

  return (
    <div role="group" aria-label={t(ui.language.groupLabel)} className={styles.switcher}>
      {OPTIONS.map((option) => {
        const isActive = option.locale === locale;
        return (
          <button
            key={option.locale}
            type="button"
            lang={option.locale === 'pt' ? 'pt-BR' : 'en'}
            aria-pressed={isActive}
            aria-label={ui.language.switchTo[option.locale]}
            className={cx(styles.option, isActive && styles.active)}
            onClick={() => setLocale(option.locale)}
          >
            {option.code}
          </button>
        );
      })}
    </div>
  );
}
