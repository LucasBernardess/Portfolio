import { describe, expect, it } from 'vitest';
import { wrapIndex } from './wrapIndex';

describe('wrapIndex', () => {
  it.each([
    { index: 0, expected: 0 },
    { index: 3, expected: 3 },
    { index: 4, expected: 0 },
    { index: -1, expected: 3 },
    { index: 9, expected: 1 },
    { index: -6, expected: 2 },
  ])('com 4 itens, leva $index para $expected', ({ index, expected }) => {
    expect(wrapIndex(index, 4)).toBe(expected);
  });

  it('devolve 0 quando não há itens', () => {
    expect(wrapIndex(3, 0)).toBe(0);
  });
});
