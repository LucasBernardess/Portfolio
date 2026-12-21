import type { Locale } from '../types/content';
import { readStorage, writeStorage } from '../utils/safeStorage';

/** Chave usada para lembrar o idioma escolhido entre visitas. */
export const LOCALE_STORAGE_KEY = 'portfolio.locale';

/** Verifica, em tempo de execução, se um valor é um idioma suportado. */
export function isLocale(value: unknown): value is Locale {
  return value === 'pt' || value === 'en';
}

/**
 * Decide o idioma inicial:
 * 1. a escolha salva numa visita anterior;
 * 2. senão, português para navegadores em português e inglês para os demais.
 *
 * Recebe as fontes por parâmetro (em vez de ler `window` direto) para ser
 * fácil de testar e de reutilizar.
 */
export function detectLocale(
  savedValue: string | null,
  browserLanguages: readonly string[],
): Locale {
  if (isLocale(savedValue)) return savedValue;

  const prefersPortuguese = browserLanguages.some((language) =>
    language.toLowerCase().startsWith('pt'),
  );
  return prefersPortuguese ? 'pt' : 'en';
}

/** Lê o idioma salvo sem quebrar quando o armazenamento estiver bloqueado. */
export function readSavedLocale(): string | null {
  return readStorage(LOCALE_STORAGE_KEY);
}

/** Salva o idioma escolhido, ignorando navegadores com armazenamento bloqueado. */
export function saveLocale(locale: Locale): void {
  writeStorage(LOCALE_STORAGE_KEY, locale);
}
