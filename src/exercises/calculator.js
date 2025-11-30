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

  divide: (x, y) => {
    if (typeof x !== 'number' || typeof y !== 'number')
      throw new Error('Input must be a number');

    if (y === 0) throw new Error('Cannot divide a number by 0');

    return x / y;
  },

  multiply: (x, y) => {
    if (typeof x !== 'number' || typeof y !== 'number')
      throw new Error('Input must be a number');

    return x * y;
  },
};
