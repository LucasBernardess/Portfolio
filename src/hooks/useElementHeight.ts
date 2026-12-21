import { useEffect, useState } from 'react';

/**
 * Mede a altura de um elemento e acompanha mudanças (texto que quebra,
 * troca de idioma, redimensionamento da janela). Retorna `undefined` antes
 * da primeira medição ou se não houver `ResizeObserver`.
 */
export function useElementHeight(element: HTMLElement | null): number | undefined {
  const [height, setHeight] = useState<number>();

  useEffect(() => {
    if (!element || typeof ResizeObserver === 'undefined') return;

    const observer = new ResizeObserver(([entry]) => {
      if (entry) setHeight(entry.borderBoxSize[0]?.blockSize ?? entry.contentRect.height);
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, [element]);

  return height;
}
