function formatResult(operation, numbers, result) {
    let symbol;

    switch (operation) {
        case "add":
            symbol = "+";
            break;
        case "subtract":
            symbol = "-";
            break;
        case "multiply":
            symbol = "*";
            break;
        case "divide":
            symbol = "/";
            break;
        case "average":
            return `Average of ${numbers.join(", ")} = ${result}`;
        default:
            symbol = operation;
    }

    return `${numbers[0]} ${symbol} ${numbers[1]} = ${result}`;
}

module.exports = formatResult;