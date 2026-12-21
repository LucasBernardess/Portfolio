/** Valor aceito por `cx`: classes falsas são descartadas. */
type ClassValue = string | false | null | undefined;

/**
 * Junta nomes de classe ignorando valores vazios.
 * Ex.: `cx(styles.tab, isActive && styles.active)`.
 */
export function cx(...classes: readonly ClassValue[]): string {
  return classes.filter(Boolean).join(' ');
}
