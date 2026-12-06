// AQUACALC - ELEMENTS
const currentOperand = document.getElementById("current-operand");
const previousOperand = document.getElementById("previous-operand");

const numberButtons = document.querySelectorAll("[data-number]");
const operatorButtons = document.querySelectorAll("[data-operator]");
const actionButtons = document.querySelectorAll("[data-action]");

// CALCULATOR VARIABLES
let currentValue = "0";
let previousValue = "";
let selectedOperator = null;
let shouldResetScreen = false;

// UPDATE DISPLAY
function updateDisplay() {
    currentOperand.textContent = currentValue;

    previousOperand.textContent = selectedOperator
        ? previousValue + " " +selectedOperator
        : previousValue;
}

// ADD NUMBER
function appendNumber(number) {
    if (shouldResetScreen) {
        currentValue = number;
        shouldResetScreen = false;
    } else {
        if (currentValue === "0") {
            currentValue = number;
        } else {
            currentValue += number;
        }
    }

    updateDisplay();
}

// ADD DECIMAL
function appendDecimal() {
    if (shouldResetScreen) {
        currentValue = "0";
        shouldResetScreen = false;
    }

    if (!currentValue.includes(".")) {
        currentValue += ".";
    }

    updateDisplay();
}

// SELECT OPERATOR
function chooseOperator(operator) {
    if (selectedOperator !== null && !shouldResetScreen) {
        calculate();
    }

    previousValue = currentValue;
    selectedOperator = operator;
    shouldResetScreen = true;

    updateDisplay();
}

// CALCULATE RESULT
function calculate() {
    if (selectedOperator === null || shouldResetScreen) {
        return;
    }

    const firstNumber = parseFloat(previousValue);
    const secondNumber = parseFloat(currentValue);
    const operator = selectedOperator;

    let result;

    switch (operator) {
        case "+":
            result = firstNumber + secondNumber;
            break;

        case "-":
            result = firstNumber - secondNumber;
            break;

        case "×":
            result = firstNumber * secondNumber;
            break;

        case "÷":
            if (secondNumber === 0) {
                currentValue = "Cannot divide by zero";
                previousValue = "";
                selectedOperator = null;
                shouldResetScreen = true;
                updateDisplay();
                return;
            }

            result = firstNumber / secondNumber;
            break;
    }

    previousValue = firstNumber+ " " +operator+ " " +secondNumber+ "=";

    currentValue = String(Number(result.toPrecision(12)));

    selectedOperator = null;
    shouldResetScreen = true;

    updateDisplay();
}

// CLEAR ALL
function clearCalculator() {
    currentValue = "0";
    previousValue = "";
    selectedOperator = null;
    shouldResetScreen = false;

    updateDisplay();
}

// DELETE LAST DIGIT
function deleteNumber() {
    if (shouldResetScreen) return;

    currentValue = currentValue.slice(0, -1);

    if (currentValue === "" || currentValue === "-") {
        currentValue = "0";
    }

    updateDisplay();
}

// PERCENTAGE
function calculatePercentage() {
    currentValue = String(parseFloat(currentValue) / 100);
    shouldResetScreen = true;

    updateDisplay();
}

// NUMBER BUTTON EVENTS
numberButtons.forEach(button => {
    button.addEventListener("click", () => {
        appendNumber(button.dataset.number);
    });
});

// OPERATOR BUTTON EVENTS
operatorButtons.forEach(button => {
    button.addEventListener("click", () => {
        chooseOperator(button.dataset.operator);
    });
});

// ACTION BUTTON EVENTS
actionButtons.forEach(button => {
    button.addEventListener("click", () => {
        const action = button.dataset.action;

        switch (action) {
            case "clear":
                clearCalculator();
                break;

            case "delete":
                deleteNumber();
                break;

            case "decimal":
                appendDecimal();
                break;

            case "calculate":
                calculate();
                break;

            case "percent":
                calculatePercentage();
                break;
        }
    });
});

// KEYBOARD SUPPORT
document.addEventListener("keydown", event => {
    if (/^[0-9]$/.test(event.key)) {
        appendNumber(event.key);
    } else if (event.key === ".") {
        appendDecimal();
    } else if (["+", "-", "*", "/"].includes(event.key)) {
        const operators = {
            "+": "+",
            "-": "-",
            "*": "×",
            "/": "÷"
        };

        chooseOperator(operators[event.key]);
    } else if (event.key === "Enter" || event.key === "=") {
        event.preventDefault();
        calculate();
    } else if (event.key === "Backspace") {
        deleteNumber();
    } else if (event.key === "Escape") {
        clearCalculator();
    }
});

// INITIALIZE
updateDisplay();