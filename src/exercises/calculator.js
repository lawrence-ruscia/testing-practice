export const calculator = {
  add: (x, y) => {
    if (typeof x !== 'number' || typeof y !== 'number')
      throw new Error('Input must be a number');

    return x + y;
  },

  subtract: (x, y) => {
    if (typeof x !== 'number' || typeof y !== 'number')
      throw new Error('Input must be a number');

    return x - y;
  },
};
