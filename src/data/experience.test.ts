import { describe, expect, it } from 'vitest';
import { experiences } from './experience';

describe('experiences', () => {
  it('está em ordem cronológica reversa pelo início', () => {
    const starts = experiences.map((experience) => experience.start);
    const sorted = [...starts].sort((a, b) => b.localeCompare(a));

    expect(starts).toEqual(sorted);
  });

  it('termina sempre depois de começar', () => {
    for (const { start, end } of experiences) {
      if (end) expect(end >= start).toBe(true);
    }
  });

  it('usa ids únicos', () => {
    const ids = experiences.map((experience) => experience.id);

    expect(new Set(ids).size).toBe(ids.length);
  });
});
