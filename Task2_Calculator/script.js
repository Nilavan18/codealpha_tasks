const display = document.getElementById("display");
const displayCard = document.querySelector(".display-card");
const expressionPreview = document.getElementById("expression-preview");
const statusBadge = document.getElementById("status-badge");
const buttonsContainer = document.querySelector(".buttons");
const themeToggleBtn = document.getElementById("theme-toggle");
const historyList = document.getElementById("history-list");
const historyEmpty = document.getElementById("history-empty");
const clearHistoryBtn = document.getElementById("clear-history-btn");

const OPERATORS = new Set(["+", "-", "*", "/", "%"]);
const STORAGE_KEYS = {
    THEME: "calcora_theme_v1",
    HISTORY: "calcora_history_v1",
};
const MAX_HISTORY_ITEMS = 50;

const SUN_ICON = `
<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <circle cx="12" cy="12" r="4"></circle>
    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"></path>
</svg>`;

const MOON_ICON = `
<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
</svg>`;

let expression = "";
let hasError = false;
let justEvaluated = false;
let history = [];
let statusTimeoutId = null;
let successTimeoutId = null;

function safeStorageGet(key) {
    try {
        return window.localStorage.getItem(key);
    } catch {
        return null;
    }
}

function safeStorageSet(key, value) {
    try {
        window.localStorage.setItem(key, value);
    } catch {
        // Ignore storage quota or private-mode restrictions
    }
}

function applyTheme(theme) {
    const resolvedTheme = theme === "light" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", resolvedTheme);

    const isLight = resolvedTheme === "light";
    themeToggleBtn.setAttribute("aria-pressed", String(isLight));
    themeToggleBtn.setAttribute("aria-label", isLight ? "Switch to dark theme" : "Switch to light theme");

    const iconSlot = themeToggleBtn.querySelector(".theme-icon");
    const labelSlot = themeToggleBtn.querySelector(".theme-label");
    if (iconSlot) {
        iconSlot.innerHTML = isLight ? MOON_ICON : SUN_ICON;
    }
    if (labelSlot) {
        labelSlot.textContent = isLight ? "Dark Mode" : "Light Mode";
    }
}

function initTheme() {
    const savedTheme = safeStorageGet(STORAGE_KEYS.THEME);
    applyTheme(savedTheme === "light" ? "light" : "dark");
}

function toggleTheme() {
    const current = document.documentElement.getAttribute("data-theme");
    const nextTheme = current === "light" ? "dark" : "light";
    applyTheme(nextTheme);
    safeStorageSet(STORAGE_KEYS.THEME, nextTheme);
    showStatus(nextTheme === "light" ? "Light theme" : "Dark theme");
}

function hideStatus() {
    if (statusTimeoutId !== null) {
        window.clearTimeout(statusTimeoutId);
        statusTimeoutId = null;
    }
    statusBadge.classList.remove("is-visible", "is-error");
}

function showStatus(message, isError = false) {
    if (statusTimeoutId !== null) {
        window.clearTimeout(statusTimeoutId);
    }
    statusBadge.textContent = message;
    statusBadge.classList.toggle("is-error", isError);
    statusBadge.classList.add("is-visible");

    statusTimeoutId = window.setTimeout(() => {
        statusBadge.classList.remove("is-visible");
        statusTimeoutId = null;
    }, 1800);
}

function triggerSuccessPulse() {
    if (successTimeoutId !== null) {
        window.clearTimeout(successTimeoutId);
    }
    displayCard.classList.add("is-success");
    successTimeoutId = window.setTimeout(() => {
        displayCard.classList.remove("is-success");
        successTimeoutId = null;
    }, 350);
}

function formatReadableExpression(expr) {
    if (!expr) {
        return "";
    }

    let formatted = "";
    for (let i = 0; i < expr.length; i++) {
        const ch = expr[i];
        if (OPERATORS.has(ch)) {
            const isUnaryMinus = ch === "-" && (i === 0 || OPERATORS.has(expr[i - 1]));
            if (isUnaryMinus) {
                formatted += "-";
            } else if (ch === "*") {
                formatted += " × ";
            } else if (ch === "/") {
                formatted += " ÷ ";
            } else {
                formatted += ` ${ch} `;
            }
        } else {
            formatted += ch;
        }
    }
    return formatted.trim();
}

function updateDisplay(value, { isError = false, preview = "" } = {}) {
    display.value = value;
    display.classList.toggle("is-error", isError);
    displayCard.classList.toggle("is-error", isError);
    if (!isError) {
        displayCard.classList.remove("is-success");
    }

    expressionPreview.textContent = preview;
    expressionPreview.classList.toggle("is-error", isError);
    display.scrollLeft = display.scrollWidth;
}

function loadHistory() {
    const raw = safeStorageGet(STORAGE_KEYS.HISTORY);
    if (!raw) {
        return [];
    }

    try {
        const parsed = JSON.parse(raw);
        if (!Array.isArray(parsed)) {
            return [];
        }
        return parsed
            .filter(
                (entry) =>
                    entry &&
                    typeof entry.expression === "string" &&
                    typeof entry.result === "string" &&
                    entry.expression.length > 0 &&
                    entry.result.length > 0
            )
            .slice(0, MAX_HISTORY_ITEMS);
    } catch {
        return [];
    }
}

function saveHistory() {
    safeStorageSet(STORAGE_KEYS.HISTORY, JSON.stringify(history));
}

function renderHistory() {
    historyList.textContent = "";
    const isEmpty = history.length === 0;
    historyEmpty.hidden = !isEmpty;
    clearHistoryBtn.disabled = isEmpty;

    if (isEmpty) {
        return;
    }

    const fragment = document.createDocumentFragment();
    history.forEach((entry) => {
        const li = document.createElement("li");
        const button = document.createElement("button");
        button.type = "button";
        button.className = "history-item-btn";
        button.dataset.result = entry.result;
        button.setAttribute(
            "aria-label",
            `Reuse result ${entry.result} from ${formatReadableExpression(entry.expression)}`
        );

        const exprSpan = document.createElement("span");
        exprSpan.className = "history-item-expr";
        exprSpan.textContent = `${formatReadableExpression(entry.expression)} =`;

        const resultSpan = document.createElement("span");
        resultSpan.className = "history-item-result";
        resultSpan.textContent = entry.result;

        button.appendChild(exprSpan);
        button.appendChild(resultSpan);
        li.appendChild(button);
        fragment.appendChild(li);
    });

    historyList.appendChild(fragment);
    historyList.scrollTop = 0;
}

function addHistoryEntry(rawExpression, result) {
    history.unshift({
        expression: rawExpression,
        result,
    });
    if (history.length > MAX_HISTORY_ITEMS) {
        history.length = MAX_HISTORY_ITEMS;
    }
    saveHistory();
    renderHistory();
}

function clearHistory() {
    if (history.length === 0) {
        return;
    }
    history = [];
    saveHistory();
    renderHistory();
    showStatus("History cleared");
}

function reuseHistoryResult(result) {
    if (hasError || justEvaluated || expression === "") {
        expression = result;
        hasError = false;
        justEvaluated = false;
    } else if (OPERATORS.has(expression.slice(-1))) {
        const lastOp = expression.slice(-1);
        if (result.startsWith("-")) {
            if (lastOp === "+") {
                expression = expression.slice(0, -1) + result;
            } else if (lastOp === "-") {
                expression = expression.slice(0, -1) + "+" + result.slice(1);
            } else {
                expression += result;
            }
        } else {
            expression += result;
        }
    } else {
        expression = result;
    }

    updateDisplay(expression, { preview: "Reused from history" });
    showStatus(`Reused ${result}`);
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

function hasBinaryOperator(expr) {
    for (let i = 1; i < expr.length; i++) {
        if (OPERATORS.has(expr[i])) {
            return true;
        }
    }
    return false;
}

function clearAll() {
    expression = "";
    hasError = false;
    justEvaluated = false;
    hideStatus();
    updateDisplay("", { preview: "" });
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
    updateDisplay(expression, { preview: "" });
}

function appendNumber(value) {
    if (hasError || justEvaluated) {
        expression = "";
        hasError = false;
        justEvaluated = false;
    }
    hideStatus();

    const segment = getCurrentNumberSegment(expression);

    if (value === "00") {
        if (segment === "") {
            expression += "0";
        } else if (segment !== "0") {
            expression += "00";
        }
    } else if (segment === "0") {
        // Replace a standalone leading zero with the entered digit
        expression = expression.slice(0, -1) + value;
    } else {
        expression += value;
    }

    updateDisplay(expression, { preview: "" });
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
    updateDisplay(expression, { preview: "" });
}

function appendOperator(operator) {
    if (hasError) {
        if (operator === "-") {
            expression = "-";
            hasError = false;
            justEvaluated = false;
            updateDisplay(expression, { preview: "" });
        }
        return;
    }

    justEvaluated = false;

    if (expression === "") {
        if (operator === "-") {
            expression = "-";
            updateDisplay(expression, { preview: "" });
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

    updateDisplay(expression, { preview: "" });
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
                throw new Error("Invalid decimal format");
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
        throw new Error("Result is out of range");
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
            throw new Error("Incomplete expression");
        }

        // Allow leading unary +/- at index 0, or unary minus after *, /, % (e.g., reused negative value)
        const prevToken = pos > 0 ? tokens[pos - 1] : null;
        const canBeUnary =
            (pos === 0 && (token.value === "-" || token.value === "+")) ||
            (prevToken &&
                prevToken.type === "operator" &&
                (prevToken.value === "*" || prevToken.value === "/" || prevToken.value === "%") &&
                token.value === "-");

        if (token.type === "operator" && canBeUnary) {
            consume();
            const nextToken = peek();
            if (!nextToken || nextToken.type !== "number") {
                throw new Error("Incomplete expression");
            }
            consume();
            return token.value === "-" ? -nextToken.value : nextToken.value;
        }

        if (token.type === "number") {
            consume();
            return token.value;
        }

        throw new Error("Invalid expression");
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
                    throw new Error("Cannot divide by zero");
                }
                left /= right;
            } else {
                if (right === 0) {
                    throw new Error("Cannot modulo by zero");
                }
                left %= right;
            }

            if (!Number.isFinite(left)) {
                throw new Error("Result is out of range");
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
                throw new Error("Result is out of range");
            }
        }

        return left;
    }

    const result = parseAdditive();
    if (pos !== tokens.length) {
        throw new Error("Invalid expression");
    }

    return formatResult(result);
}

function calculateResult() {
    if (hasError || !expression) {
        return;
    }

    const rawExpression = expression;

    try {
        const formattedResult = evaluateExpression(rawExpression);
        const shouldRecordHistory = !justEvaluated && hasBinaryOperator(rawExpression);

        expression = formattedResult;
        justEvaluated = true;
        hasError = false;
        hideStatus();

        updateDisplay(expression, {
            preview: `${formatReadableExpression(rawExpression)} =`,
        });

        if (shouldRecordHistory) {
            addHistoryEntry(rawExpression, formattedResult);
            triggerSuccessPulse();
        }
    } catch (error) {
        expression = "";
        justEvaluated = false;
        hasError = true;
        const reason = error instanceof Error ? error.message : "Invalid calculation";
        updateDisplay("Error", { isError: true, preview: reason });
        showStatus(reason, true);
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

themeToggleBtn.addEventListener("click", toggleTheme);

clearHistoryBtn.addEventListener("click", clearHistory);

historyList.addEventListener("click", (event) => {
    const itemBtn = event.target.closest(".history-item-btn");
    if (!itemBtn) {
        return;
    }
    if (event.detail > 0) {
        itemBtn.blur();
    }
    const { result } = itemBtn.dataset;
    if (result !== undefined) {
        reuseHistoryResult(result);
    }
});

document.addEventListener("keydown", (event) => {
    if (event.ctrlKey || event.metaKey || event.altKey) {
        return;
    }

    const key = event.key;
    const activeEl = document.activeElement;
    const isInteractiveNonKeypadControl =
        activeEl &&
        activeEl !== document.body &&
        activeEl !== display &&
        !buttonsContainer.contains(activeEl);

    if (key === "Enter" && isInteractiveNonKeypadControl) {
        return;
    }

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

initTheme();
history = loadHistory();
renderHistory();
