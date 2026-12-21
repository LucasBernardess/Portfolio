/**
 * Mantém um índice dentro de `[0, length)`, dando a volta nas pontas.
 * Ex.: com 4 itens, `wrapIndex(-1, 4) === 3` e `wrapIndex(4, 4) === 0`.
 */
export function wrapIndex(index: number, length: number): number {
  if (length <= 0) return 0;
  return ((index % length) + length) % length;
}
