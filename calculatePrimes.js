module.exports = { getPrimes, returnPrimeArray, printPrimeArray };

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

function returnPrimeArray(primes) {
    //create the top values of the prime table
    let primeArray = [[0, ...primes]];

    //create the left values of the prime table
    for (let i = 0; i < primes.length; i++) {
        primeArray[i + 1] = [];
        primeArray[i + 1][0] = primes[i];

        for (let j = 0; j < primes.length; j++) {
            primeArray[i + 1][j + 1] = primes[i] * primes[j];
        }
    }    
    return primeArray;
}

function printPrimeArray(primeArray) {
    //loop through the prime array and print each row with tabs between each value
    for (let i = 0; i < primeArray.length; i++) {
        let row = "|";
        for (let j = 0; j < primeArray[i].length; j++) {
            //quick check to leave blank in top corner of table
            if (i === 0 && j === 0) {
                row += "\t|";
            } else {
                row += primeArray[i][j] + "\t|";
            }
        }
        console.log(row);
    }
}