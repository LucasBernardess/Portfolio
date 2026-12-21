import { describe, expect, it, vi } from 'vitest';
import { revealHorizontally } from './revealHorizontally';

/** Caixa com apenas as medidas horizontais que importam aqui. */
function horizontalBox(left: number, width: number): DOMRect {
  return DOMRect.fromRect({ x: left, y: 0, width, height: 0 });
}

/**
 * Monta um contêiner de 300px a partir de x = 0 e um filho na posição dada.
 * O jsdom não faz layout, então as medidas são simuladas.
 */
function setup(childLeft: number, childWidth: number, scrollLeft = 100) {
  const container = document.createElement('div');
  const child = document.createElement('button');
  container.append(child);

  vi.spyOn(container, 'getBoundingClientRect').mockReturnValue(horizontalBox(0, 300));
  vi.spyOn(child, 'getBoundingClientRect').mockReturnValue(horizontalBox(childLeft, childWidth));
  Object.defineProperty(container, 'scrollLeft', { value: scrollLeft, writable: true });

  return { container, child };
}

describe('revealHorizontally', () => {
  it('não rola quando o filho já está inteiro à vista', () => {
    const { container, child } = setup(50, 100);
    revealHorizontally(container, child, 16);
    expect(container.scrollLeft).toBe(100);
  });

  it('rola para a direita até mostrar o filho cortado na borda direita', () => {
    const { container, child } = setup(250, 100); // termina em 350, 50px além da borda
    revealHorizontally(container, child, 16);
    expect(container.scrollLeft).toBe(100 + 50 + 16);
  });

  it('rola para a esquerda até mostrar o filho cortado na borda esquerda', () => {
    const { container, child } = setup(-40, 100); // começa 40px antes da borda
    revealHorizontally(container, child, 16);
    expect(container.scrollLeft).toBe(100 - 40 - 16);
  });
});
