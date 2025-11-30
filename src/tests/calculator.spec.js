import { describe, it, expect } from 'vitest';
import { calculator } from '../exercises/calculator';

describe('calculator', () => {
  it('has an add() method', () => {
    expect(calculator).toHaveProperty('add');
  });

  it('has an subtract() method', () => {
    expect(calculator).toHaveProperty('subtract');
  });

  it('has an divide() method', () => {
    expect(calculator).toHaveProperty('divide');
  });

  it('has an multiply() method', () => {
    expect(calculator).toHaveProperty('multiply');
  });

  describe('add()', () => {
    it('returns the sum when given two numbers', () => {
      expect(calculator.add(5, 10)).toBe(15);
      expect(calculator.add(-1, 4)).toBe(3);
    });

    it('throws an error when given a non-number input', () => {
      const errMsg = 'Input must be a number';
      expect(() => calculator.add('s', 1)).toThrow(errMsg);
      expect(() => calculator.add(1, 'x')).toThrow(errMsg);
      expect(() => calculator.add([], {})).toThrow(errMsg);
    });
  });

  describe('subtract()', () => {
    it('returns the diff when given two numbers', () => {
      expect(calculator.subtract(5, 3)).toBe(2);
      expect(calculator.subtract(-4, 2)).toBe(-6);
      expect(calculator.subtract(-2, -5)).toBe(3);
    });

    it('throws an error when given a non-number input', () => {
      const errMsg = 'Input must be a number';
      expect(() => calculator.add('s', -1)).toThrow(errMsg);
      expect(() => calculator.add(1, 'x')).toThrow(errMsg);
      expect(() => calculator.add([], () => {})).toThrow(errMsg);
    });
  });

  describe('divide()', () => {
    it('returns the quotient when given two numbers', () => {
      expect(calculator.divide(10, 2)).toBe(5);
      expect(calculator.divide(10, 10)).toBe(1);
      expect(calculator.divide(-15, 5)).toBe(-3);
      expect(calculator.divide(-15, -5)).toBe(3);
      expect(calculator.divide(7, 2)).toBe(3.5); // fractional case
    });

    it('throws an error when a number is divided by 0', () => {
      expect(() => calculator.divide(10, 0)).toThrow(
        'Cannot divide a number by 0'
      );
      expect(() => calculator.divide(-5, 0)).toThrow(
        'Cannot divide a number by 0'
      );
    });

    it('throws an error when given a non-number input', () => {
      const errMsg = 'Input must be a number';
      expect(() => calculator.divide('s', -1)).toThrow(errMsg);
      expect(() => calculator.divide(1, 'x')).toThrow(errMsg);
      expect(() => calculator.divide([], () => {})).toThrow(errMsg);
    });
  });

  describe('multiply()', () => {
    it('returns the product when given two numbers', () => {
      expect(calculator.multiply(5, 2)).toBe(10);
      expect(calculator.multiply(10, 1)).toBe(10);
      expect(calculator.multiply(-2, 2)).toBe(-4);
      expect(calculator.multiply(-3, -3)).toBe(9);
      expect(calculator.multiply(7, 0)).toBe(0);
    });

    it('throws an error when given a non-number input', () => {
      const errMsg = 'Input must be a number';
      expect(() => calculator.multiply('s', -1)).toThrow(errMsg);
      expect(() => calculator.multiply(1, 'x')).toThrow(errMsg);
      expect(() => calculator.multiply([], () => {})).toThrow(errMsg);
    });
  });
});
