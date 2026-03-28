import { mathActions } from './calculator.js';

let currentInput = '0';
let previousInput = '';
let operator = null;

const display = document.getElementById('display');
const prevOpDisplay = document.getElementById('prev-op');

// Ekran yangilash
function updateDisplay() {
    display.innerText = currentInput;
    prevOpDisplay.innerText = operator ? `${previousInput} ${operator}` : '';
}

// Raqam qo'shish
window.appendNumber = (num) => {
    if (currentInput === '0' && num !== '.') currentInput = num;
    else currentInput += num;
    updateDisplay();
};

// Operator tanlash
window.appendOperator = (op) => {
    if (operator !== null) calculate();
    previousInput = currentInput;
    operator = op;
    currentInput = '0';
    updateDisplay();
};

// Tozalash
window.clearDisplay = () => {
    currentInput = '0';
    previousInput = '';
    operator = null;
    updateDisplay();
};

// Hisoblash
window.calculate = () => {
    let result;
    const a = parseFloat(previousInput);
    const b = parseFloat(currentInput);

    switch (operator) {
        case '+': result = mathActions.add(a, b); break;
        case '-': result = mathActions.subtract(a, b); break;
        case '*': result = mathActions.multiply(a, b); break;
        case '/': result = mathActions.divide(a, b); break;
        default: return;
    }
    
    currentInput = result.toString();
    operator = null;
    previousInput = '';
    updateDisplay();
};

// --- KEYBOARD EVENTS (Klaviatura bilan ishlash) ---
window.addEventListener('keydown', (e) => {
    if (e.key >= '0' && e.key <= '9') appendNumber(e.key);
    if (['+', '-', '*', '/'].includes(e.key)) appendOperator(e.key);
    if (e.key === 'Enter' || e.key === '=') calculate();
    if (e.key === 'Backspace') {
        currentInput = currentInput.slice(0, -1) || '0';
        updateDisplay();
    }
    if (e.key === 'Escape') clearDisplay();
    
    // Space tugmasi bosilganda (masalan, tozalash uchun ishlatsa bo'ladi)
    if (e.code === 'Space') {
        e.preventDefault(); // Sahifa pastga sakrab ketmasligi uchun
        clearDisplay();
    }
});