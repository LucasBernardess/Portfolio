import { ui } from '../../i18n/ui';
import { useLanguage } from '../../i18n/useLanguage';
import { useTheme } from '../../theme/useTheme';
import { Icon } from '../ui/Icon';
import styles from './ThemeToggle.module.css';

/**
 * Interruptor de tema. Semanticamente é um `switch` "Modo escuro": ligado
 * significa tema escuro. O botão deslizante mostra o sol ou a lua do tema atual.
 */
export function ThemeToggle() {
  const { t } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label={t(ui.theme.darkMode)}
      className={styles.toggle}
      onClick={toggleTheme}
    >
      <span className={styles.track} aria-hidden="true">
        <span className={styles.thumb}>
          <Icon name={isDark ? 'moon' : 'sun'} size={14} />
        </span>
      </span>
    </button>
  );
}
