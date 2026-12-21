import { describe, expect, it } from 'vitest';
import { highlightTerms } from './highlightTerms';

/** Só os trechos marcados, para comparar de forma legível. */
function matchedWords(text: string, stems: readonly string[]): string[] {
  return highlightTerms(text, stems)
    .filter((segment) => segment.isMatch)
    .map((segment) => segment.text);
}

describe('highlightTerms', () => {
  it('marca palavras inteiras que começam com os radicais, sem diferenciar maiúsculas', () => {
    expect(matchedWords('Desenvolvimento e pesquisa em dados', ['desenvolv', 'pesquis'])).toEqual([
      'Desenvolvimento',
      'pesquisa',
    ]);
  });

  it('inclui letras acentuadas no restante da palavra', () => {
    expect(matchedWords('Pesquisador em recomendação', ['pesquis', 'recomend'])).toEqual([
      'Pesquisador',
      'recomendação',
    ]);
  });

  it('ignora o radical quando ele aparece no meio de uma palavra', () => {
    expect(matchedWords('Codesenvolvido em equipe', ['desenvolv'])).toEqual([]);
  });

  it('preserva o texto original ao juntar os trechos', () => {
    const text = 'Research, development; and more research.';
    const segments = highlightTerms(text, ['research', 'develop']);

    expect(segments.map((segment) => segment.text).join('')).toBe(text);
    expect(segments.filter((segment) => segment.isMatch)).toHaveLength(3);
  });

  it('trata caracteres especiais do radical de forma literal', () => {
    expect(matchedWords('C++ e C#', ['c++'])).toEqual(['C++']);
  });

  it('devolve o texto sem marcação quando não há radicais válidos', () => {
    expect(highlightTerms('Sem destaque', [])).toEqual([{ text: 'Sem destaque', isMatch: false }]);
    expect(highlightTerms('Sem destaque', ['  '])).toEqual([{ text: 'Sem destaque', isMatch: false }]);
  });

  it('devolve uma lista vazia para texto vazio', () => {
    expect(highlightTerms('', ['pesquis'])).toEqual([]);
  });
});
