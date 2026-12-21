import { useEffect, useEffectEvent } from 'react';

/**
 * Observa o endereço da página e, quando ele tiver o formato `<prefixo><id>`,
 * chama `onSelect(id)`. Roda ao carregar e a cada mudança do `#`.
 *
 * Ex.: com o prefixo `#projetos/`, o endereço `#projetos/rayv` seleciona "rayv".
 */
export function useHashSelection(prefix: string, onSelect: (id: string) => void): void {
  // Evento estável que sempre enxerga a versão mais recente de `onSelect`.
  const handleSelect = useEffectEvent(onSelect);

  useEffect(() => {
    function readHash() {
      const { hash } = window.location;
      if (!hash.startsWith(prefix)) return;
      const id = decodeURIComponent(hash.slice(prefix.length));
      if (id) handleSelect(id);
    }

    readHash();
    window.addEventListener('hashchange', readHash);
    return () => window.removeEventListener('hashchange', readHash);
  }, [prefix]);
}
