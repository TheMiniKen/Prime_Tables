const { validateInput, getInput } = require('./inputs');
const { getPrimes } = require('./calculatePrimes');

async function main() {
    console.log("Prime Number Table");

    const input = await getInput();
    const primes = getPrimes(input);
    
}

main();