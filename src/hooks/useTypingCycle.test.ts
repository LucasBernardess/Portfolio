import { act, renderHook } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { nextTypingStep, useTypingCycle, type TypingTimings } from './useTypingCycle';

const TIMINGS: TypingTimings = { typeDelayMs: 10, eraseDelayMs: 5, holdMs: 100, startDelayMs: 50 };

describe('nextTypingStep', () => {
  it('espera a pausa inicial antes do primeiro caractere', () => {
    const step = nextTypingStep({ index: 0, length: 0, phase: 'typing' }, 3, 2, TIMINGS);
    expect(step).toEqual({ next: { index: 0, length: 1, phase: 'typing' }, delayMs: 50 });
  });

  it('segura a frase completa antes de começar a apagar', () => {
    const step = nextTypingStep({ index: 0, length: 3, phase: 'typing' }, 3, 2, TIMINGS);
    expect(step).toEqual({ next: { index: 0, length: 3, phase: 'erasing' }, delayMs: 100 });
  });

  it('passa para a próxima frase ao terminar de apagar, voltando à primeira no fim', () => {
    const step = nextTypingStep({ index: 1, length: 1, phase: 'erasing' }, 3, 2, TIMINGS);
    expect(step.next).toEqual({ index: 0, length: 0, phase: 'typing' });
  });

  it('ajusta o progresso quando a frase encolhe (ex.: troca de idioma)', () => {
    const step = nextTypingStep({ index: 0, length: 20, phase: 'typing' }, 4, 2, TIMINGS);
    expect(step.next).toEqual({ index: 0, length: 4, phase: 'erasing' });
  });
});

describe('useTypingCycle', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('digita, apaga e passa para a próxima frase', () => {
    const { result } = renderHook(() => useTypingCycle(['ab', 'c'], { enabled: true, ...TIMINGS }));
    expect(result.current).toBe('');

    act(() => vi.advanceTimersByTime(50));
    expect(result.current).toBe('a');

    act(() => vi.advanceTimersByTime(10));
    expect(result.current).toBe('ab');

    act(() => vi.advanceTimersByTime(100)); // pausa com a frase completa
    act(() => vi.advanceTimersByTime(5));
    expect(result.current).toBe('a');

    act(() => vi.advanceTimersByTime(5)); // apagou tudo e trocou de frase
    act(() => vi.advanceTimersByTime(50));
    expect(result.current).toBe('c');
  });

  it('mostra a primeira frase inteira, sem animar, quando desativado', () => {
    const { result } = renderHook(() => useTypingCycle(['ab', 'c'], { enabled: false, ...TIMINGS }));
    expect(result.current).toBe('ab');

    act(() => vi.advanceTimersByTime(1000));
    expect(result.current).toBe('ab');
  });
});
