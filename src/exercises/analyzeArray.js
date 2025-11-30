export const analyzeArray = (arr) => {
  const containsOnlyNumbers = arr.every((item) => typeof item === 'number');

  if (!containsOnlyNumbers) {
    throw new Error('Non-number items in the array are not allowed');
  }

  const average = arr.reduce((acc, curr) => acc + curr, 0) / arr.length;

  return { average, min: 0, max: 0, length: 0 };
};
