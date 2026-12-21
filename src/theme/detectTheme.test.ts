import { afterEach, describe, expect, it, vi } from 'vitest';
import { detectTheme, isTheme, readSavedTheme, saveTheme, THEME_STORAGE_KEY } from './detectTheme';

describe('detectTheme', () => {
  it('prefere a escolha salva numa visita anterior', () => {
    expect(detectTheme('light', true)).toBe('light');
    expect(detectTheme('dark', false)).toBe('dark');
  });

  it('segue a preferência do sistema quando não há escolha salva', () => {
    expect(detectTheme(null, true)).toBe('dark');
    expect(detectTheme(null, false)).toBe('light');
  });

  it('ignora valores salvos inválidos', () => {
    expect(detectTheme('sepia', true)).toBe('dark');
  });
});

describe('isTheme', () => {
  it('aceita apenas os temas suportados', () => {
    expect(isTheme('light')).toBe(true);
    expect(isTheme('dark')).toBe(true);
    expect(isTheme('auto')).toBe(false);
    expect(isTheme(undefined)).toBe(false);
  });
});

describe('armazenamento do tema', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('salva e lê a escolha do visitante', () => {
    saveTheme('dark');
    expect(window.localStorage.getItem(THEME_STORAGE_KEY)).toBe('dark');
    expect(readSavedTheme()).toBe('dark');
  });

  it('não quebra quando o armazenamento está bloqueado', () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new DOMException('Armazenamento bloqueado', 'SecurityError');
    });
    expect(readSavedTheme()).toBeNull();
  });
});
