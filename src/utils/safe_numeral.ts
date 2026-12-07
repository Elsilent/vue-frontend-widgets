import numeral from 'numeral';

/**
 * numeral() that passes 0 for a non-zero number below 1e-6 in magnitude. numeral 2.x formats
 * such a number as "NaN", because it parses String(value), which is exponent notation there
 * (a float residue like -3.5e-15). No format shows that many decimals, so 0 renders the same.
 */
export default (value?: unknown): numeral.Numeral =>
  numeral(typeof value === 'number' && Math.abs(value) < 1e-6 ? 0 : value);
