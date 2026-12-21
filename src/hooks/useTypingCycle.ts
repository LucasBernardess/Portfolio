import { useEffect, useState } from 'react';

/** Ritmo da animação, em milissegundos. */
export interface TypingTimings {
  /** Intervalo entre caracteres digitados. */
  readonly typeDelayMs: number;
  /** Intervalo entre caracteres apagados (mais rápido que digitar). */
  readonly eraseDelayMs: number;
  /** Pausa com a frase completa antes de apagar. */
  readonly holdMs: number;
  /** Pausa antes de começar a digitar cada frase. */
  readonly startDelayMs: number;
}

/** Em que ponto do ciclo a animação está. */
export interface TypingState {
  /** Frase atual (índice em `phrases`). */
  readonly index: number;
  /** Quantos caracteres da frase estão visíveis. */
  readonly length: number;
  readonly phase: 'typing' | 'erasing';
}

const DEFAULT_TIMINGS: TypingTimings = {
  typeDelayMs: 70,
  eraseDelayMs: 35,
  holdMs: 1800,
  startDelayMs: 450,
};

const INITIAL_STATE: TypingState = { index: 0, length: 0, phase: 'typing' };

/**
 * Próximo passo da animação e quanto esperar até ele. Função pura, separada
 * do hook para que as regras do ciclo possam ser testadas sem temporizadores:
 * digita até completar, segura a frase, apaga e passa para a próxima.
 */
export function nextTypingStep(
  state: TypingState,
  phraseLength: number,
  phraseCount: number,
  timings: TypingTimings,
): { readonly next: TypingState; readonly delayMs: number } {
  // A frase pode ter encolhido (ex.: troca de idioma no meio da digitação).
  const length = Math.min(state.length, phraseLength);

  if (state.phase === 'typing') {
    if (length < phraseLength) {
      const delayMs = length === 0 ? timings.startDelayMs : timings.typeDelayMs;
      return { next: { ...state, length: length + 1 }, delayMs };
    }
    return { next: { ...state, length, phase: 'erasing' }, delayMs: timings.holdMs };
  }

  if (length > 1) {
    return { next: { ...state, length: length - 1 }, delayMs: timings.eraseDelayMs };
  }
  return {
    next: { index: (state.index + 1) % phraseCount, length: 0, phase: 'typing' },
    delayMs: timings.eraseDelayMs,
  };
}

/**
 * Mostra as frases uma de cada vez, como se fossem digitadas e apagadas,
 * em ciclo. Com `enabled` falso (ex.: movimento reduzido), devolve a
 * primeira frase inteira e não agenda nada.
 */
export function useTypingCycle(
  phrases: readonly string[],
  { enabled, ...timings }: { readonly enabled: boolean } & Partial<TypingTimings>,
): string {
  const [state, setState] = useState<TypingState>(INITIAL_STATE);
  const { typeDelayMs, eraseDelayMs, holdMs, startDelayMs } = { ...DEFAULT_TIMINGS, ...timings };

  const phraseCount = phrases.length;
  const phrase = phrases[state.index % Math.max(phraseCount, 1)] ?? '';

  useEffect(() => {
    if (!enabled || phraseCount === 0) return;

    const { next, delayMs } = nextTypingStep(state, phrase.length, phraseCount, {
      typeDelayMs,
      eraseDelayMs,
      holdMs,
      startDelayMs,
    });
    const timer = window.setTimeout(() => setState(next), delayMs);
    return () => window.clearTimeout(timer);
  }, [enabled, state, phrase.length, phraseCount, typeDelayMs, eraseDelayMs, holdMs, startDelayMs]);

  if (!enabled) return phrases[0] ?? '';
  return phrase.slice(0, state.length);
}
