import type { Localized } from '../types/content';

/**
 * Cria um valor `Localized` igual em todos os idiomas.
 * Útil para nomes próprios e de tecnologias, que não se traduzem.
 */
export function untranslated<T>(value: T): Localized<T> {
  return { pt: value, en: value };
}
