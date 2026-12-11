import { describe, expect, it } from 'vitest';
import numeral from '../numeral';

describe('numeral', () => {
  // A sum of amounts that cancel out leaves a residue like this, which numeral 2.x formats as "NaN".
  it('formats a float residue below 1e-6 as zero', () => {
    expect(numeral(-3.552713678800501e-15).format('0,0.00')).toBe('0,00');
  });
});
