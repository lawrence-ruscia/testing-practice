export const capitalize = (str) => {
  if (typeof str !== 'string') {
    throw new Error('Input must be a string');
  }

  const firstChar = str[0].toUpperCase();
  return firstChar + str.slice(1);
};
