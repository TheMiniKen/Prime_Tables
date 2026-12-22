module.exports = { getPrimes };

function getPrimes(amount) {
    let limit = 20;
    let primes = [];



    while (primes.length < amount) {

        //create a new array of numbers expecting every number to be prime
        const isPrime = new Array(limit + 1).fill(true);

        // set first numbers to be false since they are not prime
        isPrime[0] = false;
        isPrime[1] = false;
        
        //look through each number and mark all multiples of that number as not prime up to the point of the square root of the limit
        for (let i = 2; i * i <= limit; i++) {
            if (isPrime[i]) {
                for (let j = i * i; j <= limit; j += i) {
                    isPrime[j] = false;
                }
            }
        }

        primes = [];

        //add all numbers that are still marked as prime to the primes array
        for (let i = 2; i <= limit; i++) {
            if (isPrime[i]) {
                primes.push(i);
            }
        }

        //double the limit and repeat until we have enough primes
        limit *= 2;
    }

    //return the list of prime sliced by the amount requested
    return primes.slice(0, amount);
}
