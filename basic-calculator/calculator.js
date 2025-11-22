// --- Basic Calculator (Pure Functions Only) ---
// This version works in Node.js and is suitable for unit testing

function add(a, b) {
    return a + b;
}

function subtract(a, b) {
    return a - b;
}

function multiply(a, b) {
    return a * b;
}

function divide(a, b) {
    if (b === 0) return "Error";
    return a / b;
}

// Central operator function
function operate(operator, a, b) {
    a = Number(a);
    b = Number(b);

    if (operator === "add") return add(a, b);
    if (operator === "subtract") return subtract(a, b);
    if (operator === "multiply") return multiply(a, b);
    if (operator === "divide") return divide(a, b);

    return "Unknown operator";
}

// Export functions so Node/Jest can use them
module.exports = {
    add,
    subtract,
    multiply,
    divide,
    operate
};

// Quick manual run test:
if (require.main === module) {
    console.log("Test run:");
    console.log("3 + 4 =", operate("add", 3, 4));
    console.log("20 - 6 =", operate("subtract", 20, 6));
    console.log("7 * 8 =", operate("multiply", 7, 8));
    console.log("40 / 5 =", operate("divide", 40, 5));
}
