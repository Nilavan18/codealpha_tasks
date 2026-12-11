const display = document.getElementById("display");
const buttonsContainer = document.querySelector(".buttons");

const OPERATORS = new Set(["+", "-", "*", "/", "%"]);

let expression = "";
let hasError = false;
let justEvaluated = false;

function updateDisplay(value, isError = false) {
    display.value = value;
    display.classList.toggle("is-error", isError);
    display.scrollLeft = display.scrollWidth;
}

function getCurrentNumberSegment(expr) {
    let lastOperatorIndex = -1;
    for (let i = expr.length - 1; i >= 0; i--) {
        if (OPERATORS.has(expr[i])) {
            lastOperatorIndex = i;
            break;
        }
    }
    return expr.slice(lastOperatorIndex + 1);
}

function clearAll() {
    expression = "";
    hasError = false;
    justEvaluated = false;
    updateDisplay("");
}

function deleteLast() {
    if (hasError) {
        clearAll();
        return;
    }
    if (!expression) {
        return;
    }
    expression = expression.slice(0, -1);
    justEvaluated = false;
    updateDisplay(expression);
}

function appendNumber(value) {
    if (hasError || justEvaluated) {
        expression = "";
        hasError = false;
        justEvaluated = false;
    }

    const segment = getCurrentNumberSegment(expression);

    if (value === "00") {
        if (segment === "") {
            expression += "0";
        } else if (segment !== "0") {
            expression += "00";
        }
    } else if (segment === "0") {
        // Replace a standalone leading zero with the new digit
        expression = expression.slice(0, -1) + value;
    } else {
        expression += value;
    }

    updateDisplay(expression);
}

function appendDecimal() {
    if (hasError || justEvaluated) {
        expression = "";
        hasError = false;
        justEvaluated = false;
    }

    const segment = getCurrentNumberSegment(expression);
    if (segment.includes(".")) {
        return;
    }

    expression += segment === "" ? "0." : ".";
    updateDisplay(expression);
}

function appendOperator(operator) {
    if (hasError) {
        if (operator === "-") {
            expression = "-";
            hasError = false;
            justEvaluated = false;
            updateDisplay(expression);
        }
        return;
    }

    justEvaluated = false;

    if (expression === "") {
        if (operator === "-") {
            expression = "-";
            updateDisplay(expression);
        }
        return;
    }

    if (expression === "-") {
        return;
    }

    const lastChar = expression.slice(-1);
    if (OPERATORS.has(lastChar)) {
        // Replace trailing operator to prevent invalid consecutive operators
        expression = expression.slice(0, -1) + operator;
    } else if (lastChar === ".") {
        expression = expression.slice(0, -1) + operator;
    } else {
        expression += operator;
    }

    updateDisplay(expression);
}

function tokenize(expr) {
    const tokens = [];
    let i = 0;

    while (i < expr.length) {
        const ch = expr[i];

        if (/\s/.test(ch)) {
            i++;
            continue;
        }

        if ((ch >= "0" && ch <= "9") || ch === ".") {
            let numStr = "";
            let dotCount = 0;

            while (i < expr.length && ((expr[i] >= "0" && expr[i] <= "9") || expr[i] === ".")) {
                if (expr[i] === ".") {
                    dotCount++;
                }
                numStr += expr[i];
                i++;
            }

            if (dotCount > 1 || numStr === ".") {
                throw new Error("Invalid number format");
            }

            const num = Number(numStr);
            if (!Number.isFinite(num)) {
                throw new Error("Number out of range");
            }

            tokens.push({ type: "number", value: num });
            continue;
        }

        if (OPERATORS.has(ch)) {
            tokens.push({ type: "operator", value: ch });
            i++;
            continue;
        }

        throw new Error(`Unsupported character: ${ch}`);
    }

    return tokens;
}

function formatResult(value) {
    if (!Number.isFinite(value)) {
        throw new Error("Result is not finite");
    }

    if (value === 0) {
        return "0";
    }

    const absValue = Math.abs(value);
    if (absValue >= 1e15 || absValue < 1e-10) {
        return String(Number(value.toPrecision(12)));
    }

    return String(Number(value.toFixed(10)));
}

function evaluateExpression(expr) {
    const tokens = tokenize(expr);
    if (tokens.length === 0) {
        throw new Error("Empty expression");
    }

    let pos = 0;

    function peek() {
        return tokens[pos];
    }

    function consume() {
        return tokens[pos++];
    }

    function parsePrimary() {
        const token = peek();
        if (!token) {
            throw new Error("Unexpected end of expression");
        }

        // Allow leading unary + or - only at the start of the expression
        if (pos === 0 && token.type === "operator" && (token.value === "-" || token.value === "+")) {
            consume();
            const nextToken = peek();
            if (!nextToken || nextToken.type !== "number") {
                throw new Error("Invalid unary expression");
            }
            consume();
            return token.value === "-" ? -nextToken.value : nextToken.value;
        }

        if (token.type === "number") {
            consume();
            return token.value;
        }

        throw new Error("Unexpected operator");
    }

    function parseMultiplicative() {
        let left = parsePrimary();

        while (peek() && peek().type === "operator" && (peek().value === "*" || peek().value === "/" || peek().value === "%")) {
            const operator = consume().value;
            const right = parsePrimary();

            if (operator === "*") {
                left *= right;
            } else if (operator === "/") {
                if (right === 0) {
                    throw new Error("Division by zero");
                }
                left /= right;
            } else {
                if (right === 0) {
                    throw new Error("Modulo by zero");
                }
                left %= right;
            }

            if (!Number.isFinite(left)) {
                throw new Error("Calculation overflow");
            }
        }

        return left;
    }

    function parseAdditive() {
        let left = parseMultiplicative();

        while (peek() && peek().type === "operator" && (peek().value === "+" || peek().value === "-")) {
            const operator = consume().value;
            const right = parseMultiplicative();

            left = operator === "+" ? left + right : left - right;

            if (!Number.isFinite(left)) {
                throw new Error("Calculation overflow");
            }
        }

        return left;
    }

    const result = parseAdditive();
    if (pos !== tokens.length) {
        throw new Error("Invalid trailing input");
    }

    return formatResult(result);
}

function calculateResult() {
    if (hasError || !expression) {
        return;
    }

    try {
        const formatted = evaluateExpression(expression);
        expression = formatted;
        justEvaluated = true;
        hasError = false;
        updateDisplay(expression);
    } catch {
        expression = "";
        justEvaluated = false;
        hasError = true;
        updateDisplay("Error", true);
    }
}

function highlightButton(selector) {
    const button = buttonsContainer.querySelector(selector);
    if (!button) {
        return;
    }
    button.classList.add("is-pressed");
    window.setTimeout(() => {
        button.classList.remove("is-pressed");
    }, 120);
}

buttonsContainer.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (!button) {
        return;
    }

    // Prevent mouse focus from lingering and triggering the button on Enter
    if (event.detail > 0) {
        button.blur();
    }

    const { action, value } = button.dataset;

    if (action === "clear") {
        clearAll();
    } else if (action === "delete") {
        deleteLast();
    } else if (action === "calculate") {
        calculateResult();
    } else if (value === ".") {
        appendDecimal();
    } else if (OPERATORS.has(value)) {
        appendOperator(value);
    } else if (value !== undefined) {
        appendNumber(value);
    }
});

document.addEventListener("keydown", (event) => {
    if (event.ctrlKey || event.metaKey || event.altKey) {
        return;
    }

    const key = event.key;

    if (/^[0-9]$/.test(key)) {
        event.preventDefault();
        highlightButton(`[data-value="${key}"]`);
        appendNumber(key);
    } else if (key === ".") {
        event.preventDefault();
        highlightButton('[data-value="."]');
        appendDecimal();
    } else if (OPERATORS.has(key)) {
        event.preventDefault();
        highlightButton(`[data-value="${key}"]`);
        appendOperator(key);
    } else if (key === "Enter" || key === "=") {
        event.preventDefault();
        highlightButton('[data-action="calculate"]');
        calculateResult();
    } else if (key === "Backspace") {
        event.preventDefault();
        highlightButton('[data-action="delete"]');
        deleteLast();
    } else if (key === "Escape") {
        event.preventDefault();
        highlightButton('[data-action="clear"]');
        clearAll();
    }
});
