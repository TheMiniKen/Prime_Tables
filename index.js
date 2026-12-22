const { validateInput, getInput, repeatPrompt } = require('./inputs');
const { getPrimes, returnPrimeArray, printPrimeArray } = require('./calculatePrimes');

async function main() {
    console.log("Prime Number Table");
  
    let runAgain = true;
    do {
        const input = await getInput();
        const primes = getPrimes(input);
        printPrimeArray(returnPrimeArray(primes));
        runAgain = await repeatPrompt();
    } while (runAgain);
    console.log("Thank you. Goodbye!");
}

main();