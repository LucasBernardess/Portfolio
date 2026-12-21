/**
 * Acesso ao `localStorage` que nunca quebra a página: em modo privado ou com
 * armazenamento bloqueado, a leitura devolve `null` e a escrita é ignorada
 * (a preferência vale só para a visita atual).
 */

/** Lê um valor salvo, ou `null` se não houver ou se o armazenamento estiver bloqueado. */
export function readStorage(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

/** Salva um valor, ignorando navegadores com armazenamento bloqueado. */
export function writeStorage(key: string, value: string): void {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // Sem armazenamento disponível: nada a fazer.
  }
}
