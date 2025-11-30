import { describe, it, expect, beforeAll } from 'vitest';
import { analyzeArray } from '../exercises/analyzeArray';

describe('analyzeArray', () => {
  it('returns an object with the correct shape', () => {
    const result = analyzeArray([1, 2, 3]);
    expect(result).toEqual({
      average: expect.any(Number),
      min: expect.any(Number),
      max: expect.any(Number),
      length: expect.any(Number),
    });
  });

  it('throws an error when given a non-number item in the array', () => {
    const errMsg = 'Non-number items in the array are not allowed';
    expect(() => analyzeArray([10, 's', 30])).toThrow(errMsg);
    expect(() => analyzeArray([31, 32, '$'])).toThrow(errMsg);
    expect(() => analyzeArray([1, 2, 3])).not.toThrow(errMsg);
  });

  it('throws an error when array is empty', () => {
    expect(() => analyzeArray([])).toThrow('Array cannot be empty');
  });

  describe('analyze', () => {
    it('returns the average of all the numbers in the array', () => {
      expect(analyzeArray([10, 20, 30, 40]).average).toBe(25);
      expect(analyzeArray([31.2, 32.3, 33.4, 34.5]).average).toBeCloseTo(32.85);
      expect(analyzeArray([10, -5, 12.4]).average).toBeCloseTo(5.8);
    });
  });

  describe('min', () => {
    it('returns the min number in the array', () => {
      expect(analyzeArray([5, 10, 2, 6]).min).toBe(2);
      expect(analyzeArray([12.4, -5, -2, 20]).min).toBe(-5);
    });
  });

  describe('max', () => {
    it('returns the max number in the array', () => {
      expect(analyzeArray([5, 10, 2, 6]).max).toBe(10);
      expect(analyzeArray([12.4, -5, -2, 20]).max).toBe(20);
    });
  });

  describe('length', () => {
    it('returns the length of array', () => {
      expect(analyzeArray([5, 10, 2, 6]).length).toBe(4);
      expect(analyzeArray([12.4, -5, -2, 20, 14]).length).toBe(5);
    });
  });
});
