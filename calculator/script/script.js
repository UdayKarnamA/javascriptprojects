let currentInputvalue = '';
let previousInputvalue = '';
let currentOperation = ''

function appendNumber(number) {
    currentInputvalue += number;
    document.getElementById('display').value = `${previousInputvalue} ${currentOperation} ${currentInputvalue}`;
}

function appendOperation(operation) {
    if (currentInputvalue === '') return;
    if (previousInputvalue !== '') {
        calculate();
    }
    currentOperation = operation;
    previousInputvalue = currentInputvalue;
    currentInputvalue = '';
    document.getElementById('display').value = `${previousInputvalue} ${currentOperation} ${currentInputvalue}`;
}
function calculate() {
    if (previousInputvalue === '' || currentInputvalue === '') return;
    let result;
    let prev = parseFloat(previousInputvalue);
    let current = parseFloat(currentInputvalue);

    switch (currentOperation) {
        case '+':
            result = prev + current;
            break;
        case '-':
            result = prev - current;
            break;
        case 'X':
            result = prev * current;
            break;
        case '/':
            if (current === 0) {
                alert("Cannot divide by zero");
                return;
            }
            result = prev / current;
            break;
        default:
            return;
    }

    currentInputvalue = result.toString();
    currentOperation = '';
    previousInputvalue = '';
    document.getElementById('display').value = currentInputvalue;
}

function clearDisplay() {
    currentInputvalue = '';
    previousInputvalue = '';
    currentOperation = '';
    document.getElementById('display').value = '';
}