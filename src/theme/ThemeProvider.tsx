import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import { ThemeContext, type ThemeContextValue } from './ThemeContext';
import {
  THEME_BROWSER_COLOR,
  detectTheme,
  readSavedTheme,
  saveTheme,
  systemPrefersDark,
  type Theme,
} from './detectTheme';

interface ThemeProviderProps {
  readonly children: ReactNode;
  /** Permite fixar o tema inicial (útil em testes). */
  readonly initialTheme?: Theme;
}

/**
 * Guarda o tema ativo e o aplica ao documento: o atributo `data-theme` do
 * <html> troca as variáveis de cor de `global.css`, e a cor da barra do
 * navegador acompanha o fundo da página.
 */
export function ThemeProvider({ children, initialTheme }: ThemeProviderProps) {
  const [theme, setThemeState] = useState<Theme>(
    () => initialTheme ?? detectTheme(readSavedTheme(), systemPrefersDark()),
  );

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', THEME_BROWSER_COLOR[theme]);
  }, [theme]);

  const setTheme = useCallback((next: Theme) => {
    setThemeState(next);
    saveTheme(next);
  }, []);

  const toggleTheme = useCallback(() => setTheme(theme === 'dark' ? 'light' : 'dark'), [theme, setTheme]);

  const value = useMemo<ThemeContextValue>(
    () => ({ theme, setTheme, toggleTheme }),
    [theme, setTheme, toggleTheme],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}
