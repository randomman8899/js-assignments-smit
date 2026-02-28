const buttons = document.getElementById('buttonDiv');
const display = document.getElementById("display");
let firstNum = ""

let operator = ""
let operatorEmpty = true

let secondNum = ""



buttons.addEventListener('click', (event) => {
    let target = event.target;
    let value = "";
    let isNum = false

    switch (target.id) {
        case 'num':
            value = target.getAttribute('value')
            inputNumber(value, operatorEmpty)
            
            
            break;
        case 'operator':
            value = target.getAttribute('value')
            canOperate(operatorEmpty)
            inputOperator(value)
            break;

        case 'equal':
            operate(firstNum, secondNum, operator)
            firstNum = ""
            break;

        case 'clearButton':
            clearDisplay()
            break;

        case 'backspace':
            backspace()
    }

    console.log(firstNum)
    console.log(secondNum)
    console.log(operator)
});


function clearDisplay() {
    display.textContent = "";
    firstNum = ""
    secondNum = ""
    operator = ""
    operatorEmpty = true
}

function backspace(){
    let oldValue = display.textContent
    let newValue = oldValue.slice(0, -1)
    display.textContent = newValue

    if(operatorEmpty){
        firstNum = newValue
    }
    else{
        secondNum = newValue
    }
}

function inputNumber(num, opEmpty){
    if (opEmpty){
        firstNum += num;
        display.textContent = firstNum
    }
    else{
        display.textContent = ""
        secondNum += num;
        display.textContent = secondNum
    }
}

function inputOperator(op){
    operator = op
    operatorEmpty = false
}

function canOperate(opEmpty){
    if (!opEmpty){
        console.log("can operate")
        operate(firstNum, secondNum, operator)
    }
}

function operate(num1, num2, op){
    console.log("Operating")
    let result

    if (op === "+"){
        result = Number(num1) + Number(num2)
    }

    else if (op === "-"){
        result = Number(num1) - Number(num2)
    }

    else if (op === "*"){
        result = Number(num1) * Number(num2)
    }

    else if (op === "/"){
        result = Number(num1) / Number(num2)
        result = result.toFixed(4)
    }

    else{
        console.log("Invalid Operator")
        return;
    }
    
    result = result.toString()

    display.textContent = result

    firstNum = result
    secondNum = ""
    operator = ""
    operatorEmpty = true

    return;
}
