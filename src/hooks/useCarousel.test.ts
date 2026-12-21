import { act, renderHook } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { useCarousel } from './useCarousel';

describe('useCarousel', () => {
  it('começa no primeiro slide por padrão', () => {
    const { result } = renderHook(() => useCarousel(4));
    expect(result.current.activeIndex).toBe(0);
  });

  it('aceita um slide inicial, ajustando valores fora do intervalo', () => {
    const { result } = renderHook(() => useCarousel(4, 5));
    expect(result.current.activeIndex).toBe(1);
  });

  it('avança e volta dando a volta nas pontas', () => {
    const { result } = renderHook(() => useCarousel(3));

    act(() => result.current.previous());
    expect(result.current.activeIndex).toBe(2);

    act(() => result.current.next());
    expect(result.current.activeIndex).toBe(0);
  });

  it('vai direto para um slide', () => {
    const { result } = renderHook(() => useCarousel(4));

    act(() => result.current.goTo(2));
    expect(result.current.activeIndex).toBe(2);

    act(() => result.current.goTo(-1));
    expect(result.current.activeIndex).toBe(3);
  });
});
