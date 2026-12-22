const { createInterface } = require('node:readline/promises');
module.exports = { validateInput, getInput };


function validateInput(input) {
    input = input.trim()
    if (Number.isInteger(Number(input))) {
        if (Number(input) < 1) {
            console.log("Please enter a postive integer")
            return false
        } else {
            return true
        }        
    } else {
        console.log("Please enter a valid number")
        return false
    }
}


async function getInput() {
    let valid = false
    let amount = null

    const rl = createInterface({
        input: process.stdin,
        output: process.stdout
    });

    do  {
        rl.question("How many primes would you like to calculate? ", (amount) => {
            valid = validateInput(amount);
            rl.close();
        });
    } while (valid == false)

    console.log(`Calculating ${amount} primes.`);
    return Number(amount.trim());
}