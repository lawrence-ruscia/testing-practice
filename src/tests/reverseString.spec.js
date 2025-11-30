import { describe, expect, it } from 'vitest';
import { reverseString } from '../exercises/reverseString';

describe('reverseString()', () => {
  it('returns a string', () => {
    expect(typeof reverseString('')).toBe('string');
  });

  it('returns the same length of the given string', () => {
    const expectedLength = 'javascript'.length;
    const actualLength = reverseString('javascript').length;
    expect(actualLength).toEqual(expectedLength);
  });

  it('returns the given string reversed', () => {
    expect(reverseString('react')).toBe('tcaer');
    expect(reverseString('JavaScript')).toBe('tpircSavaJ');
  });

  it('throws an error when given a non-string input', () => {
    const errMsg = 'Input must be a string';
    expect(() => reverseString(123)).toThrow(errMsg);
    expect(() => reverseString([])).toThrow(errMsg);
    expect(() => reverseString({})).toThrow(errMsg);
  });
});
