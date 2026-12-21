import { describe, expect, it } from 'vitest';
import { formatPeriod, formatYearMonth } from './formatPeriod';

describe('formatYearMonth', () => {
  it('formata mês abreviado e ano em cada idioma', () => {
    expect(formatYearMonth('2025-08', 'pt')).toBe('ago. 2025');
    expect(formatYearMonth('2025-08', 'en')).toBe('Aug 2025');
  });

  it('mantém o mês certo no primeiro dia do ano, independente do fuso', () => {
    expect(formatYearMonth('2025-01', 'pt')).toBe('jan. 2025');
  });
});

describe('formatPeriod', () => {
  it('liga o início e o fim com um travessão', () => {
    expect(formatPeriod('2024-11', '2025-08', 'pt', 'atual')).toBe('nov. 2024 – ago. 2025');
  });

  it('usa o rótulo de "atual" quando não há data final', () => {
    expect(formatPeriod('2025-08', undefined, 'en', 'Present')).toBe('Aug 2025 – Present');
  });
});
