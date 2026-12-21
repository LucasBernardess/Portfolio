import { useEffect, useState } from 'react';

/**
 * Informa qual seção está no meio da tela, para destacar o item
 * correspondente no menu. Retorna `null` quando nenhuma está visível.
 */
export function useActiveSection(sectionIds: readonly string[]): string | null {
  const [activeId, setActiveId] = useState<string | null>(null);

  useEffect(() => {
    // Navegadores antigos e o ambiente de testes podem não ter o observer.
    if (typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        }
      },
      // Considera "ativa" a seção que cruza uma faixa fina no meio da tela.
      { rootMargin: '-45% 0px -50% 0px' },
    );

    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((element): element is HTMLElement => element !== null);
    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, [sectionIds]);

  return activeId;
}
