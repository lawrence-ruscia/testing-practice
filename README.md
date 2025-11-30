
# Testing Practice – JavaScript + Jest

A small JavaScript testing project focused on **Test-Driven Development (TDD)** using Jest.
Your goal is to **write the tests first**, then implement the functions until all tests pass.

## Project Requirements

Write tests for each of the following features, then implement the code to make the tests pass.

### ✔ 1. `capitalize(string)`

Returns the input string with its first character capitalized.

### ✔ 2. `reverseString(string)`

Returns the reversed version of the input string.

### ✔ 3. `calculator` object

Create an object containing four methods:

- `add(a, b)`

- `subtract(a, b)`

- `divide(a, b)`

- `multiply(a, b)`

Each method should take two numbers and return the correct calculation.

### ✔ 4. `caesarCipher(string, shift)`

Applies a Caesar cipher to the string using the given shift factor.

Your tests should cover:

- Alphabet wrapping
  Example:
  `caesarCipher('xyz', 3) → 'abc'`

- Case preservation
  Example:
  `caesarCipher('HeLLo', 3) → 'KhOOr'`

- Non-alphabetic characters remain unchanged
  Example:
  `caesarCipher('Hello, World!', 3) → 'Khoor, Zruog!'`

### ✔ 5. `analyzeArray(array)`

Takes an array of numbers and returns an object containing:

- `average`

- `min`

- `max`

- `length`

Example:

```javascript
analyzeArray([1, 8, 3, 4, 2, 6]);
// → {
average: 4,
min: 1,
max: 8,
length: 6
}
```

### How to Run the Tests

```bash
npm install
npm test
```
