let currentInput = "0";
let expression = "";
let shouldResetDisplay = false;

const currentDisplay = document.getElementById("current-display");
const operationDisplay = document.getElementById("operation-display");

function updateDisplay() {
    currentDisplay.value = currentInput;
    operationDisplay.value = expression;
}

function appendNumber(number) {
    if (currentInput === "0" || shouldResetDisplay) {
        currentInput = number;
        shouldResetDisplay = false;
    } else {
        currentInput += number;
    }
    updateDisplay();
}

function appendConstant(constant) {
    if (constant === 'pi') currentInput = Math.PI.toFixed(6).toString();
    if (constant === 'e') currentInput = Math.E.toFixed(6).toString();
    shouldResetDisplay = true;
    updateDisplay();
}

function appendDecimal() {
    if (!currentInput.includes(".")) {
        currentInput += ".";
    }
    updateDisplay();
}

function clearAll() {
    currentInput = "0";
    expression = "";
    shouldResetDisplay = false;
    updateDisplay();
}

function toggleSign() {
    if (currentInput !== "0") {
        currentInput = (parseFloat(currentInput) * -1).toString();
        updateDisplay();
    }
}

function setOperator(operator) {
    expression = currentInput + " " + operator + " ";
    shouldResetDisplay = true;
    updateDisplay();
}

function appendFunction(func) {
    if (func === '^') {
        expression = currentInput + " ^ ";
    } else if (func === '!') {
        expression = currentInput + "!";
    }
    shouldResetDisplay = true;
    updateDisplay();
}

// -- PROFESYONEL BİLİMSEL MATEMATİK ALGORİTMALARI --

// 1. Bilimsel Fonksiyonlar (Tek Değişkenli)
function calculate科学(func) {
    const val = parseFloat(currentInput);
    if (isNaN(val)) return;

    let result;
    switch (func) {
        case 'sin': result = Math.sin(val); break;
        case 'cos': result = Math.cos(val); break;
        case 'tan': result = Math.tan(val); break;
        case 'sqrt': result = val < 0 ? "Error" : Math.sqrt(val); break;
        case 'log': result = val <= 0 ? "Error" : Math.log10(val); break;
        case 'ln': result = val <= 0 ? "Error" : Math.log(val); break;
    }
    currentInput = result.toString();
    expression = `${func}(${val})`;
    shouldResetDisplay = true;
    updateDisplay();
}

// 2. İki Değişkenli İşlemler & Ayrıştırma (Parsing)
function calculateResult() {
    if (expression.includes(" ")) {
        const parts = expression.trim().split(" ");
        const prev = parseFloat(parts[0]);
        const op = parts[1];
        const current = parseFloat(currentInput);
        
        let result;
        if (op === '^') {
            result = Math.pow(prev, current);
        } else {
            // Basit operatörler için State Machine
            switch (op) {
                case '+': result = prev + current; break;
                case '-': result = prev - current; break;
                case '*': result = prev * current; break;
                case '/': result = current === 0 ? "Error" : prev / current; break;
            }
        }
        currentInput = result.toString();
    } else if (expression.includes("!")) {
        const val = parseInt(expression.slice(0, -1));
        currentInput = val < 0 ? "Error" : factorial(val).toString();
    }
    
    expression = "";
    shouldResetDisplay = true;
    updateDisplay();
}

// Faktöriyel Algoritması (Yinelemeli / Recursive)
function factorial(n) {
    if (n === 0 || n === 1) return 1;
    return n * factorial(n - 1);
}