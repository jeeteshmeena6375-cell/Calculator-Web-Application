/*=========================================
        DOM ELEMENTS
=========================================*/

const display = document.getElementById("display");
const expression = document.getElementById("expression");
const clock = document.getElementById("clock");
const historyList = document.getElementById("historyList");
const clearHistoryBtn = document.getElementById("clearHistory");
const themeBtn = document.getElementById("themeBtn");

let currentInput = "";
let memory = 0;
let history = JSON.parse(localStorage.getItem("calculatorHistory")) || [];

/*=========================================
        LIVE CLOCK
=========================================*/

function updateClock() {
    const now = new Date();

    clock.textContent = now.toLocaleTimeString();
}

setInterval(updateClock, 1000);
updateClock();

/*=========================================
        DISPLAY
=========================================*/

function updateDisplay() {

    display.value = currentInput || "0";

    expression.textContent = currentInput;

}


/*=========================================
        BUTTON EVENTS
=========================================*/

const buttons = document.querySelectorAll(".buttons button");

buttons.forEach(button => {

    button.addEventListener("click", () => {

        const value = button.textContent;

        handleInput(value);

    });

});

/*=========================================
        INPUT HANDLER
=========================================*/

function handleInput(value) {

    switch (value) {

        case "AC":
            currentInput = "";
            break;

        case "⌫":
            currentInput = currentInput.slice(0, -1);
            break;

        case "=":
            calculate();
            return;

        case "×":
            currentInput += "*";
            break;

        case "÷":
            currentInput += "/";
            break;

        case "−":
            currentInput += "-";
            break;

        case "π":
            currentInput += Math.PI;
            break;

        case "e":
            currentInput += Math.E;
            break;

        case "√":
            sqrt();
            return;

        case "x²":
            square();
            return;

        case "x³":
            cube();
            return;

        case "xʸ":
            currentInput += "**";
            break;

        case "sin":
            trig("sin");
            return;

        case "cos":
            trig("cos");
            return;

        case "tan":
            trig("tan");
            return;

        case "log":
            log10();
            return;

        case "ln":
            naturalLog();
            return;

        case "x!":
            factorial();
            return;

        case "|x|":
            absolute();
            return;

        case "Rand":
            currentInput = Math.random().toFixed(6);
            break;

        default:
            currentInput += value;

    }

    updateDisplay();

}

/*=========================================
        CALCULATE
=========================================*/

function calculate() {

    if (currentInput.trim() === "") return;

    try {

        let result = eval(currentInput);

        if (!isFinite(result))
            throw "Math Error";

        addHistory(currentInput, result);

        currentInput = result.toString();

    }

    catch {

        currentInput = "Error";

    }

    updateDisplay();

}

/*=========================================
        FUNCTIONS
=========================================*/

function getValue() {

    return Number(eval(currentInput));

}

function square() {

    currentInput = Math.pow(getValue(), 2).toString();

    updateDisplay();

}

function cube() {

    currentInput = Math.pow(getValue(), 3).toString();

    updateDisplay();

}

function sqrt() {

    currentInput = Math.sqrt(getValue()).toString();

    updateDisplay();

}

function trig(type) {

    const value = getValue();

    switch (type) {

        case "sin":

            currentInput = Math.sin(value).toString();

            break;

        case "cos":

            currentInput = Math.cos(value).toString();

            break;

        case "tan":

            currentInput = Math.tan(value).toString();

            break;

    }

    updateDisplay();

}

function log10() {

    currentInput = Math.log10(getValue()).toString();

    updateDisplay();

}

function naturalLog() {

    currentInput = Math.log(getValue()).toString();

    updateDisplay();

}

function absolute() {

    currentInput = Math.abs(getValue()).toString();

    updateDisplay();

}

function factorial() {

    let n = Math.floor(getValue());

    if (n < 0) {

        currentInput = "";

        display.value = "Invalid Expression";

        showToast("Invalid Expression");

        updateDisplay();

        return;

    }

    let result = 1;

    for (let i = 2; i <= n; i++)

        result *= i;

    currentInput = result.toString();

    updateDisplay();

}

/*=========================================
        MEMORY
=========================================*/

const memoryButtons = document.querySelectorAll(".memory");

memoryButtons.forEach(btn => {

    btn.addEventListener("click", () => {

        switch (btn.dataset.value) {

            case "MC":

                memory = 0;

                break;

            case "MR":

                currentInput += memory;

                break;

            case "M+":

                memory += getValue();

                break;

            case "M-":

                memory -= getValue();

                break;

        }

        updateDisplay();

    });

});

/*=========================================
        HISTORY
=========================================*/

function addHistory(expressionText, result) {

    history.unshift(`${expressionText} = ${result}`);

    if (history.length > 20)

        history.pop();

    localStorage.setItem("calculatorHistory", JSON.stringify(history));

    renderHistory();

}

function renderHistory() {

    historyList.innerHTML = "";

    if (history.length === 0) {

        historyList.innerHTML = "<p>No Calculations Yet</p>";

        return;

    }

    history.forEach(item => {

        const div = document.createElement("div");

        div.className = "history-item";

        div.textContent = item;

        historyList.appendChild(div);

    });

}

renderHistory();

clearHistoryBtn.onclick = () => {

    history = [];

    localStorage.removeItem("calculatorHistory");

    renderHistory();

};

/*=========================================
        THEME
=========================================*/

themeBtn.onclick = () => {

    document.body.classList.toggle("light-mode");

};

/*=========================================
        KEYBOARD SUPPORT
=========================================*/

document.addEventListener("keydown", (e) => {

    const key = e.key;

    if ("0123456789".includes(key))
        currentInput += key;

    else if ("+-*/().%".includes(key))
        currentInput += key;

    else if (key === "Enter") {

        e.preventDefault();

        calculate();

        return;

    }

    else if (key === "Backspace")

        currentInput = currentInput.slice(0, -1);

    else if (key === "Delete")

        currentInput = "";

    updateDisplay();

});

/*=========================================
        START
=========================================*/

updateDisplay();