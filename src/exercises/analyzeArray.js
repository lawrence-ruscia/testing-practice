export const analyzeArray = (arr) => {
  const containsOnlyNumbers = arr.every((item) => typeof item === 'number');

  if (!containsOnlyNumbers) {
    throw new Error('Non-number items in the array are not allowed');
  }

  const average = arr.reduce((acc, curr) => acc + curr, 0) / arr.length;

  const min = Math.min(...arr);

  return { average, min, max: 0, length: 0 };
};
