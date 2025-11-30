export const analyzeArray = (arr) => {
  if (arr.length === 0) throw new Error('Array cannot be empty');

  const containsOnlyNumbers = arr.every((item) => typeof item === 'number');

  if (!containsOnlyNumbers) {
    throw new Error('Non-number items in the array are not allowed');
  }

  const average = arr.reduce((acc, curr) => acc + curr, 0) / arr.length;

  const min = Math.min(...arr);
  const max = Math.max(...arr);

  return { average, min, max, length: arr.length };
};
