const { validateInput, getInput } = require('./inputs');
const { getPrimes, returnPrimeArray, printPrimeArray } = require('./calculatePrimes');

async function main() {
    console.log("Prime Number Table");
    
    const input = await getInput();
    const primes = getPrimes(input);
    printPrimeArray(returnPrimeArray(primes));
    
}

main();