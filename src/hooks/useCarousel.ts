import { useCallback, useState } from 'react';
import { wrapIndex } from '../utils/wrapIndex';

interface CarouselControls {
  /** Índice do slide visível. */
  readonly activeIndex: number;
  /** Vai para um slide específico (índices fora do intervalo dão a volta). */
  readonly goTo: (index: number) => void;
  /** Avança um slide; do último volta ao primeiro. */
  readonly next: () => void;
  /** Volta um slide; do primeiro vai ao último. */
  readonly previous: () => void;
}

/**
 * Estado e navegação de um carrossel circular com `length` slides.
 * Contém só a lógica; a apresentação fica a cargo do componente que o usa.
 */
export function useCarousel(length: number, initialIndex = 0): CarouselControls {
  const [activeIndex, setActiveIndex] = useState(() => wrapIndex(initialIndex, length));

  const goTo = useCallback((index: number) => setActiveIndex(wrapIndex(index, length)), [length]);
  const next = useCallback(() => setActiveIndex((index) => wrapIndex(index + 1, length)), [length]);
  const previous = useCallback(
    () => setActiveIndex((index) => wrapIndex(index - 1, length)),
    [length],
  );

  return { activeIndex, goTo, next, previous };
}
