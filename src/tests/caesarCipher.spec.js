import { describe, it, expect } from 'vitest';
import { caesarCipher } from '../exercises/caesarCipher';

describe('caesarCipher() - takes a string and a shift factor and returns it', () => {
  it('returns the same length as the given string', () => {
    const expectedLength = 'react'.length;
    const actualLength = caesarCipher('react', 3).length;
    expect(actualLength).toBe(expectedLength);
  });

  it(`returns a string with each character 'shifted' `, () => {
    expect(caesarCipher('HELLO', 3)).toBe('KHOOR');
    expect(caesarCipher('React', 3)).toBe('Uhdfw');
    expect(caesarCipher('  Java   ', 7)).toBe('  Qhch   ');
  });

  it('wraps around the alphabet correctly', () => {
    expect(caesarCipher('XYZ', 3)).toBe('ABC');
    expect(caesarCipher('xyz', 3)).toBe('abc');
  });

  it('handles shifts larger than 26', () => {
    expect(caesarCipher('abc', 51)).toBe('zab');
  });

  it(`does not modify non-alphabetical characters`, () => {
    expect(caesarCipher('HE#L|LO', 3)).toBe('KH#O|OR');
    expect(caesarCipher('123Street', 5)).toBe('123Xywjjy');
    expect(caesarCipher('12345', 5)).toBe('12345');
  });

  it('throws an error when given a non-string input', () => {
    const errMsg = 'Input must be a string';
    expect(() => caesarCipher(67, 3)).toThrow(errMsg);
    expect(() => caesarCipher({}, 3)).toThrow(errMsg);
  });

  it('throws an error when shift is not a positive integer', () => {
    const errMsg = 'Shift must be a positive integer';
    expect(() => caesarCipher('HELLO', -1)).toThrow(errMsg);
    expect(() => caesarCipher('HELLO', 1.5)).toThrow(errMsg);
    expect(() => caesarCipher('HELLO', {})).toThrow(errMsg);
  });
});
