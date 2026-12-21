import { useContext } from 'react';
import { LanguageContext, type LanguageContextValue } from './LanguageContext';

/**
 * Acessa o idioma ativo e a função `t` de tradução.
 * Falha cedo, com mensagem clara, se usado fora do `LanguageProvider`.
 */
export function useLanguage(): LanguageContextValue {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage precisa ser usado dentro de <LanguageProvider>.');
  }
  return context;
}
