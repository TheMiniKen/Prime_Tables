const { createInterface } = require('node:readline/promises');
module.exports = { validateInput, getInput, repeatPrompt };

//input validation to check if input is positive integer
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

//retrieve input from the user
async function getInput() {
    let valid = false
    let amount = null

    const rl = createInterface({
        input: process.stdin,
        output: process.stdout
    });

    do  {
        amount = await rl.question("How many primes would you like to calculate? ");
        valid = validateInput(amount);
    } while (!valid)

    console.log(`Calculating ${amount} primes.`);
    rl.close();
    return Number(amount.trim());
}

//function to repeat the code if the user wants to calculate more prime tables
async function repeatPrompt() {
    const rl = createInterface({
        input: process.stdin,
        output: process.stdout
    });

    const answer = await rl.question("Would you like to calculate more primes? (yes/no) ");
    rl.close();
    if (answer.trim().toLowerCase() === "yes" || answer.trim().toLowerCase() === "y") {
        return true;
    } else {
        return false;
    }
}