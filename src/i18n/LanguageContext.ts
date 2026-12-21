import { createContext } from 'react';
import type { Locale, Localized } from '../types/content';

/** O que o contexto de idioma oferece aos componentes. */
export interface LanguageContextValue {
  /** Idioma ativo. */
  readonly locale: Locale;
  /** Troca o idioma ativo (e persiste a escolha). */
  readonly setLocale: (locale: Locale) => void;
  /** Resolve um valor traduzido para o idioma ativo. */
  readonly t: <T>(value: Localized<T>) => T;
}

/**
 * Contexto de idioma. Fica num arquivo próprio, separado do provider e do hook,
 * para que cada módulo tenha uma única responsabilidade.
 */
export const LanguageContext = createContext<LanguageContextValue | null>(null);
