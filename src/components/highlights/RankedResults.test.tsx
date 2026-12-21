import { screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { untranslated } from '../../data/untranslated';
import { renderWithProviders } from '../../test/renderWithProviders';
import type { RankedSearch } from '../../types/content';
import { RankedResults } from './RankedResults';

/** Resultados fora de ordem de propósito, para verificar a ordenação. */
const search: RankedSearch = {
  query: { pt: 'dados e busca', en: 'data and search' },
  highlightStems: { pt: ['dad', 'busc'], en: ['data', 'search'] },
  results: [
    {
      id: 'menos-relevante',
      path: untranslated(['projetos', 'a']),
      title: untranslated('Resultado menos relevante'),
      snippet: { pt: 'Busca simples', en: 'Simple search' },
      score: 0.5,
      href: '#a',
    },
    {
      id: 'mais-relevante',
      path: untranslated(['projetos', 'b']),
      title: untranslated('Resultado mais relevante'),
      snippet: { pt: 'Ciência de dados', en: 'Data science' },
      score: 0.9,
      href: '#b',
    },
  ],
};

describe('RankedResults', () => {
  it('ordena os resultados pela relevância, do maior para o menor', () => {
    renderWithProviders(<RankedResults search={search} />);

    const links = within(screen.getByRole('list')).getAllByRole('link');
    expect(links.map((link) => link.textContent)).toEqual([
      'Resultado mais relevante',
      'Resultado menos relevante',
    ]);
    expect(links.map((link) => link.getAttribute('href'))).toEqual(['#b', '#a']);
  });

  it('mostra a consulta, identificada para leitores de tela', () => {
    renderWithProviders(<RankedResults search={search} />);
    const query = screen.getByText('dados e busca');
    expect(query.parentElement).toHaveTextContent('Consulta: dados e busca');
  });

  it('destaca nos trechos as palavras da consulta', () => {
    const { container } = renderWithProviders(<RankedResults search={search} />);
    const marked = [...container.querySelectorAll('mark')].map((mark) => mark.textContent);
    expect(marked).toEqual(['dados', 'Busca']);
  });

  it('formata a relevância conforme o idioma', () => {
    renderWithProviders(<RankedResults search={search} />, { locale: 'en' });
    expect(screen.getByText('relevance 0.90')).toBeInTheDocument();
    expect(screen.getByText('2 results ranked by relevance')).toBeInTheDocument();
  });
});
