const display = document.querySelector(".display");
const buttons = document.querySelectorAll(".buttons button");

let currentInput = "";
let justCalculated = false;

buttons.forEach(function (button) {
    button.addEventListener("click", function () {
        const value = button.getAttribute("data-value");
        const action = button.getAttribute("data-action");

        if (action === "clear") {
            currentInput = "";
            justCalculated = false;
            display.textContent = "0";
            return;
        }

        if (action === "delete") {
            currentInput = currentInput.slice(0, -1);
            display.textContent = currentInput === "" ? "0" : currentInput;
            return;
        }

        if (action === "toggle-sign") {
            if (currentInput === "" || currentInput === "0") {
                return;
            }

            if (currentInput.startsWith("-")) {
                currentInput = currentInput.slice(1);
            } else {
                currentInput = "-" + currentInput;
            }

            display.textContent = currentInput;
            return;
        }

        if (action === "calculate") {
            if (currentInput === "") {
                return;
            }

            try {
                const safeExpr = currentInput.replace(/[^0-9+\-*/.%]/g, "");
                const answer = Function('"use strict"; return (' + safeExpr + ")")();
                if (!Number.isFinite(answer)) {
                    display.textContent = "Error";
                    currentInput = "";
                } else {
                    currentInput = String(answer);
                    display.textContent = currentInput;
                    justCalculated = true;
                }
            } catch (e) {
                display.textContent = "Error";
                currentInput = "";
            }
            return;
        }

        if (value !== null) {
            const isOperator = ["+", "-", "*", "/", "%"].includes(value);
            if (justCalculated && !isOperator) {
                currentInput = value;
                justCalculated = false;
            } else {
                currentInput += value;
                justCalculated = false;
            }
            display.textContent = currentInput;
        }
    });
});