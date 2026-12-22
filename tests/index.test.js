
const test = require('node:test');
const assert = require('node:assert');

const { validateInput } = require('../inputs');
const { getPrimes, returnPrimeArray } = require('../calculatePrimes');

test('validate console input (valid int)', () => {
    const result = validateInput("10");
    assert.strictEqual(result, true);
});

test('validate console input (invalid int)', () => {
    const result = validateInput("-5");
    assert.strictEqual(result, false);
});

test('validate console input (invalid float)', () => {
    const result = validateInput("1.9");
    assert.strictEqual(result, false);
});

test('validate console input (invalid string)', () => {
    const result = validateInput("prime");
    assert.strictEqual(result, false);
});

test('check number returned is correct', () => {
    const result = getPrimes(10);
    assert.strictEqual(result.length, 10);
});


test('get list of primes', () => {
    const result = getPrimes(5);
    assert.deepStrictEqual(result, [2, 3, 5, 7, 11]);
});

test('get array of prime table', () => {
    result = returnPrimeArray(getPrimes(3));
    assert.deepStrictEqual(result, [[0, 2, 3, 5], [2, 4, 6, 10], [3, 6, 9, 15], [5, 10, 15, 25]]);
});

