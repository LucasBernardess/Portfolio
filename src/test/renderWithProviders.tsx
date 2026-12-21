import { render, type RenderResult } from '@testing-library/react';
import type { ReactElement } from 'react';
import { LanguageProvider } from '../i18n/LanguageProvider';
import type { Theme } from '../theme/detectTheme';
import { ThemeProvider } from '../theme/ThemeProvider';
import type { Locale } from '../types/content';

interface ProviderOptions {
  /** Idioma inicial (padrão: português). */
  readonly locale?: Locale;
  /** Tema inicial (padrão: claro). */
  readonly theme?: Theme;
}

/**
 * Renderiza um componente dentro dos provedores de tema e idioma, com valores
 * fixos, para que o resultado não dependa do navegador nem do sistema.
 */
export function renderWithProviders(
  element: ReactElement,
  { locale = 'pt', theme = 'light' }: ProviderOptions = {},
): RenderResult {
  return render(
    <ThemeProvider initialTheme={theme}>
      <LanguageProvider initialLocale={locale}>{element}</LanguageProvider>
    </ThemeProvider>,
  );
}
