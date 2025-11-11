const display = document.getElementById('display');
const history = document.getElementById('history');
const buttons = document.querySelectorAll('.btn');

// VARIABLES

let input = display;
let num1 = null;
let num2 = null;
let sign = null;

let currentInput = '';


// no button clicked
buttons.forEach(button => {
  button.addEventListener('click', () => {



    if (!isNaN(button.value)) {

        currentInput += button.value;

      display.value = currentInput;
    }

    else if (button.value === '+' || button.value === '-' || button.value === '*' || button.value === '/') {
        num1 = parseFloat(currentInput);
        sign = button.value;
        currentInput = '';
        history.textContent = `${num1} ${sign}`; 

    }
    else if (button.value === 'C') {
        currentInput = '';
        num1 = null;
        num2 = null;
        sign = null;
        display.value = '';
    }
    else if (button.value === '=') {
        num2 = parseFloat(currentInput);
        let result;
        switch (sign) {
            case '+':
                result = add(num1, num2);
                break;
            case '-':
                result = subtract(num1, num2);
                break;
            case '*':
                result = multiply(num1, num2);
                break;
            case '/':
                result = divide(num1, num2);
                break;
            default:
                result = num2;
        }
        history.textContent = `${num1} ${sign} ${num2}`;
        display.value = result;
        currentInput = result === 'Error' ? '' : String(result);
        num1 = null;
        num2 = null;
        sign = null;
    }
    else if (button.value === '.') {
        if (!currentInput.includes('.')) {
            currentInput += '.';
            display.value = currentInput;
            history.textContent = '';
        }
    }
  });
});

function add(a,b) {
    return a + b;
}

function subtract(a,b) {
    return a - b;
}

function multiply(a,b) {
    return a * b;
}

function divide(a,b) {
    if (b === 0) {
        return 'Error';
    }
    return a / b;
}
