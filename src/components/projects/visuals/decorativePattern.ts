/**
 * Gera um padrão de células ligadas/desligadas a partir de um texto.
 * O resultado é sempre o mesmo para o mesmo texto (determinístico), então a
 * ilustração não muda a cada renderização. Serve só de enfeite (ex.: um QR Code).
 */
export function decorativePattern(seedText: string, length: number): boolean[] {
  // Semente a partir do texto (hash simples, estilo djb2).
  let seed = 5381;
  for (const char of seedText) {
    seed = (seed * 33 + char.charCodeAt(0)) >>> 0;
  }

  // Gerador congruente linear: barato e suficiente para um padrão visual.
  const cells: boolean[] = [];
  for (let index = 0; index < length; index += 1) {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    cells.push(seed % 100 < 48);
  }
  return cells;
}
