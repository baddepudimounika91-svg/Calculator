
let display = document.getElementById("display");
let buttons = document.querySelectorAll(".buttons button");

let currentValue = "";
let previousValue = "";
let operator = "";
let resetDisplay = false;

buttons.forEach(function(button) {
    button.addEventListener("click", function() {
        let value = button.textContent;

        if (value === "C") {
            currentValue = "";
            previousValue = "";
            operator = "";
            display.value = "";
        }

        else if (value === "+" || value === "-" ||
                 value === "*" || value === "/") {

            if (currentValue === "") return;

            previousValue = currentValue;
            operator = value;
            currentValue = "";
        }

        else if (value === "=") {
            if (previousValue === "" || currentValue === "" || !operator) return;

            let a = Number(previousValue);
            let b = Number(currentValue);
            let result;

            if (operator === "+") result = a + b;
            else if (operator === "-") result = a - b;
            else if (operator === "*") result = a * b;
            else if (operator === "/") {
                if (b === 0) {
                    display.value = "Cannot divide by zero";
                    currentValue = "";
                    previousValue = "";
                    operator = "";
                    resetDisplay = true;
                    return;
                }
                result = a / b;
            }

            currentValue = String(result);
            display.value = currentValue;
            previousValue = "";
            operator = "";
            resetDisplay = true;
        }

        else if (value === ".") {
            if (resetDisplay) {
                currentValue = "";
                resetDisplay = false;
            }

            if (!currentValue.includes(".")) {
                currentValue += currentValue === "" ? "0." : ".";
            }
        }

        else {
            if (resetDisplay) {
                currentValue = "";
                resetDisplay = false;
            }

            currentValue += value;
        }
        if (value !== "=" && value !== "C") {
    if (operator !== "") {
        display.value = previousValue + " " + operator + " " + currentValue;
    } else {
        display.value = currentValue;
    }
}

    });
});
