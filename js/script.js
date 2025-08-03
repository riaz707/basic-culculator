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
            const isNumber = !isNaN(parseFloat(value)) || value === '.';

            // যদি ডিসপ্লেতে 'Error' থাকে তবে তা পরিষ্কার করবে
            if (display.value === 'Error') {
                if (isNumber || value === 'AC') {
                    currentInput = '0';
                    updateDisplay(currentInput);
                } else {
                    // Error অবস্থায় অপারেটর বা সমান বোতাম চাপলে কিছু হবে না
                    return;
                }
            }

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
                if (currentInput !== '0') {
                    currentInput = (parseFloat(currentInput) * -1).toString();
                    updateDisplay(currentInput);
                }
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
                // যদি আগে কোনো অপারেটর চেপে থাকে, তাহলে আগেরটা বাদ দিয়ে নতুনটা সেট করবে
                if (firstOperand !== null && operator && waitForSecondOperand) {
                    operator = value;
                    return;
                }

                if (firstOperand === null) {
                    firstOperand = parseFloat(currentInput);
                } else if (operator) {
                    // যদি আগের গণনা থাকে, তাহলে তা সম্পন্ন করবে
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
                if (operator && firstOperand !== null && !waitForSecondOperand) {
                    const secondOperand = parseFloat(currentInput);
                    const result = performCalculation(operator, firstOperand, secondOperand);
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
                    waitForSecondOperand = true;
                    updateDisplay(currentInput);
                }
                return;
            }

            // সংখ্যা এবং দশমিক বোতামের লজিক
            if (isNumber) {
                if (waitForSecondOperand) {
                    // যদি দ্বিতীয় সংখ্যা ইনপুট দেওয়ার জন্য অপেক্ষা করা হয়
                    currentInput = value;
                    waitForSecondOperand = false;
                } else {
                    if (currentInput === '0' && value !== '.') {
                        // যদি প্রথম ইনপুট '0' হয় এবং সেটি দশমিক না হয়
                        currentInput = value;
                    } else if (value === '.' && currentInput.includes('.')) {
                        // যদি একটি দশমিক ইতিমধ্যে থাকে, তাহলে কিছু করবে না
                    } else {
                        currentInput += value;
                    }
                }
                updateDisplay(currentInput);
            }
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