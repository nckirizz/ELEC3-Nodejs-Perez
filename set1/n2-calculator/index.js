// Name: Nick Irish Perez
// Section: IV-BSIT A
// Activity: N2 - Modular Calculator 
// Date: November 28, 2026

const operations = require("./operations");
const formatResult = require("./formatter");
const os = require("os");

const operation = process.argv[2];
const numbers = process.argv.slice(3).map(Number);

console.log(`Calculator running on ${os.platform()}`);

if (!operation || numbers.length === 0) {
    console.log("Usage: node index.js <operation> <number1> <number2>...");
    console.log("Operations: add, subtract, multiply, divide, average");
    process.exit(1);
}

if (numbers.some(isNaN)) {
    console.log("Error: Please enter valid numbers.");
    process.exit(1);
}

try {
    if (!operations[operation]) {
        throw new Error("Unknown operation. Use add, subtract, multiply, divide, or average.");
    }

    if (operation === "average") {
        const result = operations.average(numbers);
        console.log(formatResult(operation, numbers, result));
    } else {
        if (numbers.length !== 2) {
            throw new Error("This operation requires exactly two numbers.");
        }

        const result = operations[operation](numbers[0], numbers[1]);
        console.log(formatResult(operation, numbers, result));
    }
} catch (error) {
    console.log(`Error: ${error.message}`);
}
