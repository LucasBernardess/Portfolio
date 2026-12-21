import { useRef, type PointerEvent } from 'react';

interface SwipeOptions {
  readonly onSwipeLeft: () => void;
  readonly onSwipeRight: () => void;
  /** Distância horizontal mínima, em pixels, para contar como gesto. */
  readonly threshold?: number;
}

interface SwipeHandlers {
  readonly onPointerDown: (event: PointerEvent<HTMLElement>) => void;
  readonly onPointerUp: (event: PointerEvent<HTMLElement>) => void;
  readonly onPointerCancel: () => void;
}

/**
 * Detecta gestos de arrastar para os lados em telas de toque e canetas.
 *
 * O mouse fica de fora de propósito: arrastar com ele serve para selecionar
 * texto, e quem usa mouse já tem os botões de anterior e próximo.
 * O elemento deve usar `touch-action: pan-y` para manter a rolagem vertical.
 */
export function useSwipe({ onSwipeLeft, onSwipeRight, threshold = 48 }: SwipeOptions): SwipeHandlers {
  const start = useRef<{ x: number; y: number } | null>(null);

  return {
    onPointerDown(event) {
      if (event.pointerType === 'mouse') return;
      start.current = { x: event.clientX, y: event.clientY };
    },
    onPointerUp(event) {
      const origin = start.current;
      start.current = null;
      if (!origin) return;

      const deltaX = event.clientX - origin.x;
      const deltaY = event.clientY - origin.y;
      // Ignora toques curtos e gestos mais verticais (rolagem da página).
      if (Math.abs(deltaX) < threshold || Math.abs(deltaX) < Math.abs(deltaY)) return;

      if (deltaX < 0) onSwipeLeft();
      else onSwipeRight();
    },
    onPointerCancel() {
      start.current = null;
    },
  };
}
