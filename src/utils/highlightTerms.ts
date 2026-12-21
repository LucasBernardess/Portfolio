/** Trecho de texto e se ele corresponde a um termo buscado. */
export interface TextSegment {
  readonly text: string;
  readonly isMatch: boolean;
}

/** Escapa caracteres especiais para usar o texto literalmente numa RegExp. */
function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * Divide `text` em segmentos, marcando as palavras que começam com algum dos
 * radicais informados (sem diferenciar maiúsculas), como o realce de termos
 * numa página de resultados de busca.
 *
 * Ex.: `highlightTerms('Pesquisa em dados', ['pesquis'])` →
 * `[{ text: 'Pesquisa', isMatch: true }, { text: ' em dados', isMatch: false }]`.
 */
export function highlightTerms(text: string, stems: readonly string[]): TextSegment[] {
  const validStems = stems.map((stem) => stem.trim()).filter(Boolean);
  if (validStems.length === 0 || text.length === 0) {
    return text.length > 0 ? [{ text, isMatch: false }] : [];
  }

  // Palavra que começa com o radical e segue até o fim (letras com acento inclusas).
  // O lookbehind garante que o radical está no início da palavra.
  const pattern = new RegExp(
    `(?<![\\p{L}\\p{N}])(?:${validStems.map(escapeRegExp).join('|')})[\\p{L}\\p{N}]*`,
    'giu',
  );

  const segments: TextSegment[] = [];
  let cursor = 0;

  for (const match of text.matchAll(pattern)) {
    const start = match.index;
    if (start > cursor) {
      segments.push({ text: text.slice(cursor, start), isMatch: false });
    }
    segments.push({ text: match[0], isMatch: true });
    cursor = start + match[0].length;
  }

  if (cursor < text.length) {
    segments.push({ text: text.slice(cursor), isMatch: false });
  }

  return segments;
}
