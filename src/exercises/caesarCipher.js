export const caesarCipher = (str, shift) => {
  if (typeof str !== 'string') throw new Error('Input must be a string');

  if (shift < 0 || shift % 1 !== 0)
    throw new Error('Shift must be a positive integer');

  // Normalize shift to always be between 0–25
  const normalizedShift = ((shift % 26) + 26) % 26;

  return str
    .split('')
    .map((char) => shiftChar(char, normalizedShift))
    .join('');
};

const shiftChar = (char, shift) => {
  // Check if it's uppercase
  if (char >= 'A' && char <= 'Z') {
    return shiftWithinRange(char, shift, 'A');
  }

  // Check if it's lowercase
  if (char >= 'a' && char <= 'z') {
    return shiftWithinRange(char, shift, 'a');
  }

  // Non-alphabet characters are unchanged
  return char;
};

const shiftWithinRange = (char, shift, baseChar) => {
  const base = baseChar.charCodeAt(0);
  const code = char.charCodeAt(0) - base;
  const shifted = (code + shift) % 26;
  return String.fromCharCode(shifted + base);
};
