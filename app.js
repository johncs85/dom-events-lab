/*-------------------------------- Constants --------------------------------*/
const display = document.querySelector('.display')
// display.textContent = "hello"
const allNumbers = document.querySelectorAll('.number')
const allOperators = document.querySelectorAll('.operator')
const equals = document.querySelector('.equals')
/*-------------------------------- Variables --------------------------------*/
let allDisplay = []

/*------------------------ Cached Element References ------------------------*/

/*----------------------------- Event Listeners -----------------------------*/
allNumbers.forEach((number) => {
    number.addEventListener('click', (event) => {
        // console.log(event.target.innerText)
        allDisplay.push(event.target.innerText)
        display.innerText = allDisplay.join("")
        // console.log(firstNum)
    })
})


const ops = allOperators.forEach((op) => {
    op.addEventListener('click', (event) => {
        const currentOp = event.target.innerText;

        if (currentOp !== 'C') {
        // validate before pushing
        if (!validateOp(currentOp)) {
            display.innerText = "Invalid operation";
            return;
        }

        allDisplay.push(currentOp);
        display.innerText = allDisplay.join("");
        console.log(allDisplay);
        }

        if (currentOp === 'C') {
        allDisplay = [];
        display.innerText = "";
        }
    });
});

/*-------------------------------- Functions --------------------------------*/
const validateOp = function(currentOp) {
        const lastItem = allDisplay[allDisplay.length - 1]

        // Prevent two operators in a row or operator at start
        if (!lastItem && isNaN(currentOp)) {
            return false
        }
        if (isNaN(lastItem) && isNaN(currentOp)) {
            return false
        }

        return true
}

const add = function(num1, num2) {
    return num1 + num2
}

const subtract =  function(num1, num2) {
    return num1 - num2
}

const divide =  function(num1, num2) {
    return num1 / num2
}

const multipy =  function(num1, num2) {
    return num1 * num2
}

const calc = function() {
    equals.addEventListener('click', (event) => {
        // Do calculations
        const expression = allDisplay.join("")

        let operator
        if (expression.includes('+')) operator = '+'
        else if (expression.includes('-')) operator = '-'
        else if (expression.includes('*')) operator = '*'
        else if (expression.includes('/')) operator = '/'

        if (!operator) {
            display.innerText = expression
            return
        }

        const parts = expression.split(operator)
        const num1 = parseFloat(parts[0])
        const num2 = parseFloat(parts[1])

        let result
        if (operator === '+') result = add(num1, num2)
        if (operator === '-') result = subtract(num1, num2)
        if (operator === '*') result = multipy(num1, num2)
        if (operator === '/') result = divide(num1, num2)

        display.innerText = result
        allDisplay = [result.toString()]
        
    })
}

calc()
