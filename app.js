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
    })
}

calc()
