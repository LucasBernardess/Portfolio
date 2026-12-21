import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import type { Locale, Localized } from '../types/content';
import { LanguageContext, type LanguageContextValue } from './LanguageContext';
import { detectLocale, readSavedLocale, saveLocale } from './detectLocale';
import { ui } from './ui';

/** Atributo `lang` do HTML para cada idioma, usado por leitores de tela e tradutores. */
const HTML_LANG: Localized = { pt: 'pt-BR', en: 'en' };

interface LanguageProviderProps {
  readonly children: ReactNode;
  /** Permite fixar o idioma inicial (útil em testes). */
  readonly initialLocale?: Locale;
}

/** Fornece o idioma ativo e a função de tradução para toda a árvore. */
export function LanguageProvider({ children, initialLocale }: LanguageProviderProps) {
  const [locale, setLocaleState] = useState<Locale>(
    () => initialLocale ?? detectLocale(readSavedLocale(), navigator.languages ?? []),
  );

  // Mantém o documento coerente com o idioma: atributo lang e título da aba.
  useEffect(() => {
    document.documentElement.lang = HTML_LANG[locale];
    document.title = ui.meta.title[locale];
  }, [locale]);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
    saveLocale(next);
  }, []);

  // `useMemo` evita recriar o objeto (e re-renderizar consumidores) sem necessidade.
  const value = useMemo<LanguageContextValue>(
    () => ({
      locale,
      setLocale,
      t: <T,>(localized: Localized<T>) => localized[locale],
    }),
    [locale, setLocale],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}
