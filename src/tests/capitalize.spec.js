import { describe, expect, it } from 'vitest';
import { capitalize } from '../exercises/capitalize';

describe('capitalize()', () => {
  it('returns a string', () => {
    expect(typeof capitalize('javascript')).toBe('string');
  });

  it('preserves all characters expect the first one', () => {
    expect(capitalize('javascript').slice(1)).toMatch('avascript');
  });

  it('returns the given string with the first character capitalized', () => {
    expect(capitalize('javascript')).toBe('Javascript');
    expect(capitalize('react')).toBe('React');
  });

  it('throws an error when given a non-string character', () => {
    const errMsg = 'Input must be a string';
    expect(() => capitalize(111)).toThrow(errMsg);
    expect(() => capitalize([])).toThrow(errMsg);
    expect(() => capitalize({})).toThrow(errMsg);
  });
});
