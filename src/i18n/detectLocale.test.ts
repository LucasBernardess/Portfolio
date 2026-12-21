import { afterEach, describe, expect, it, vi } from 'vitest';
import { detectLocale, isLocale, LOCALE_STORAGE_KEY, readSavedLocale, saveLocale } from './detectLocale';

describe('detectLocale', () => {
  it('prefere a escolha salva numa visita anterior', () => {
    expect(detectLocale('en', ['pt-BR'])).toBe('en');
    expect(detectLocale('pt', ['en-US'])).toBe('pt');
  });

  it('ignora valores salvos que não são idiomas suportados', () => {
    expect(detectLocale('fr', ['pt-BR'])).toBe('pt');
  });

  it('usa português para qualquer variante de português do navegador', () => {
    expect(detectLocale(null, ['PT-pt', 'en'])).toBe('pt');
    expect(detectLocale(null, ['en-US', 'pt-BR'])).toBe('pt');
  });

  it('usa inglês para os demais idiomas ou quando não há informação', () => {
    expect(detectLocale(null, ['es-ES', 'fr'])).toBe('en');
    expect(detectLocale(null, [])).toBe('en');
  });
});

describe('isLocale', () => {
  it('aceita apenas os idiomas suportados', () => {
    expect(isLocale('pt')).toBe(true);
    expect(isLocale('en')).toBe(true);
    expect(isLocale('pt-BR')).toBe(false);
    expect(isLocale(null)).toBe(false);
  });
});

describe('armazenamento do idioma', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('salva e lê a escolha do visitante', () => {
    saveLocale('en');
    expect(window.localStorage.getItem(LOCALE_STORAGE_KEY)).toBe('en');
    expect(readSavedLocale()).toBe('en');
  });

  it('não quebra quando o armazenamento está bloqueado', () => {
    const blocked = () => {
      throw new DOMException('Armazenamento bloqueado', 'SecurityError');
    };
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(blocked);
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(blocked);

    expect(readSavedLocale()).toBeNull();
    expect(() => saveLocale('pt')).not.toThrow();
  });
});
