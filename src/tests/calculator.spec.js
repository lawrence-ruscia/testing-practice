import { describe, it, expect } from 'vitest';

import { calculator } from '../exercises/calculator';
describe('calculator', () => {
  it('returns an object type', () => {
    expect(typeof calculator).toBe('object');
  });

  describe('add()', () => {
    it('returns a number when given two numbers', () => {
      expect(typeof calculator.add(1, 2)).toBe('number');
    });

    it('returns the sum when given two numbers', () => {
      expect(calculator.add(5, 10)).toBe(15);
    });

    it('returns the sum when given a negative number', () => {
      expect(calculator.add(-1, 4)).toBe(3);
    });

    it('throws an error when given a non-number input', () => {
      expect(() => calculator.add('s', 1)).toThrow('Input must be a number');
    });
  });
});
