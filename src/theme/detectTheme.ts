import { readStorage, writeStorage } from '../utils/safeStorage';

/** Temas de cor disponíveis. */
export type Theme = 'light' | 'dark';

/**
 * Chave usada para lembrar o tema entre visitas.
 * O script de `index.html` lê a mesma chave antes da pintura; mantenha os dois iguais.
 */
export const THEME_STORAGE_KEY = 'portfolio.theme';

/** Consulta de mídia da preferência de tema do sistema. */
export const DARK_SCHEME_QUERY = '(prefers-color-scheme: dark)';

/**
 * Cor da barra do navegador em celulares para cada tema
 * (igual ao `--color-paper` de `global.css`).
 */
export const THEME_BROWSER_COLOR: Readonly<Record<Theme, string>> = {
  light: '#dde7e4',
  dark: '#0c1a1c',
};

/** Verifica, em tempo de execução, se um valor é um tema suportado. */
export function isTheme(value: unknown): value is Theme {
  return value === 'light' || value === 'dark';
}

/**
 * Decide o tema inicial: a escolha salva numa visita anterior ou, na falta
 * dela, a preferência do sistema. Recebe as fontes por parâmetro para ser
 * fácil de testar.
 */
export function detectTheme(savedValue: string | null, systemPrefersDark: boolean): Theme {
  if (isTheme(savedValue)) return savedValue;
  return systemPrefersDark ? 'dark' : 'light';
}

/** Indica se o sistema pede tema escuro (falso quando não há `matchMedia`). */
export function systemPrefersDark(): boolean {
  return typeof window.matchMedia === 'function' && window.matchMedia(DARK_SCHEME_QUERY).matches;
}

/** Lê o tema salvo sem quebrar quando o armazenamento estiver bloqueado. */
export function readSavedTheme(): string | null {
  return readStorage(THEME_STORAGE_KEY);
}

/** Salva o tema escolhido pelo visitante. */
export function saveTheme(theme: Theme): void {
  writeStorage(THEME_STORAGE_KEY, theme);
}
