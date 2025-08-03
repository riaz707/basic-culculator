document.addEventListener('DOMContentLoaded', () => {
    const display = document.getElementById('display');
    const buttons = document.querySelectorAll('.btn');
    let currentInput = '0';
    let firstOperand = null;
    let operator = null;
    let waitForSecondOperand = false;

    // ডিসপ্লে আপডেট করার ফাংশন
    function updateDisplay(value) {
        display.value = value;
    }

    buttons.forEach(button => {
        button.addEventListener('click', (event) => {
            const value = event.target.getAttribute('data-value');

            // All Clear (AC) বোতামের লজিক
            if (value === 'AC') {
                currentInput = '0';
                firstOperand = null;
                operator = null;
                waitForSecondOperand = false;
                updateDisplay(currentInput);
                return;
            }

            // ধনাত্মক বা ঋণাত্মক করার (plus/minus) লজিক
            if (value === '+/-') {
                currentInput = (parseFloat(currentInput) * -1).toString();
                updateDisplay(currentInput);
                return;
            }

            // শতাংশ (percentage) লজিক
            if (value === '%') {
                currentInput = (parseFloat(currentInput) / 100).toString();
                updateDisplay(currentInput);
                return;
            }

            // অপারেটর বোতামের (+, -, *, /) লজিক
            if (value === '+' || value === '-' || value === '*' || value === '/') {
                if (operator && waitForSecondOperand) {
                    operator = value;
                    return;
                }
                if (firstOperand === null) {
                    firstOperand = parseFloat(currentInput);
                } else if (operator) {
                    const result = performCalculation(operator, firstOperand, parseFloat(currentInput));
                    currentInput = String(result);
                    firstOperand = result;
                    updateDisplay(currentInput);
                }
                operator = value;
                waitForSecondOperand = true;
                return;
            }

            // সমান (=) বোতামের লজিক
            if (value === '=') {
                if (operator && firstOperand !== null) {
                    const result = performCalculation(operator, firstOperand, parseFloat(currentInput));
                    // ফলাফল যদি Error হয় বা NaN হয়, তা সঠিকভাবে ডিসপ্লেতে দেখানো
                    if (result === 'Error') {
                        currentInput = result;
                    } else if (isNaN(result) || !isFinite(result)) {
                        currentInput = 'Error';
                    } else {
                        currentInput = String(result);
                    }
                    firstOperand = null;
                    operator = null;
                    waitForSecondOperand = false;
                    updateDisplay(currentInput);
                }
                return;
            }

            // সংখ্যা এবং দশমিক বোতামের লজিক
            if (waitForSecondOperand) {
                currentInput = value;
                waitForSecondOperand = false;
            } else {
                if (currentInput === '0' && value !== '.') {
                    currentInput = value;
                } else if (value === '.' && currentInput.includes('.')) {
                    // যদি একটি দশমিক ইতিমধ্যে থাকে, তাহলে কিছু করবে না
                } else {
                    currentInput += value;
                }
            }
            updateDisplay(currentInput);
        });
    });

    // গাণিতিক গণনা করার ফাংশন
    function performCalculation(op, first, second) {
        switch (op) {
            case '+':
                return first + second;
            case '-':
                return first - second;
            case '*':
                return first * second;
            case '/':
                if (second === 0) {
                    return 'Error'; // শূন্য দিয়ে ভাগের ক্ষেত্রে Error দেখাবে
                }
                return first / second;
            default:
                return second;
        }
    }
});