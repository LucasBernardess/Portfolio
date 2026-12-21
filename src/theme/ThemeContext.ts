import { createContext } from 'react';
import type { Theme } from './detectTheme';

/** O que o contexto de tema oferece aos componentes. */
export interface ThemeContextValue {
  readonly theme: Theme;
  readonly setTheme: (theme: Theme) => void;
  /** Alterna entre claro e escuro. */
  readonly toggleTheme: () => void;
}

/** `null` fora do provedor, para que `useTheme` acuse o uso indevido. */
export const ThemeContext = createContext<ThemeContextValue | null>(null);
