const display = document.querySelector(".Cal-ans");
const buttons = document.querySelectorAll(".Cal-btn button");

// Display ma number ra operator add garne
function appendToDisplay(input) {
    display.textContent += input;
}

// Display clear garne
function clearDisplay() {
    display.textContent = "";
}

// Last character delete garne
function deletee() {
    display.textContent = display.textContent.slice(0, -1);
}

// Calculation garne
function calculate() {
    try {
        display.textContent = eval(display.textContent);
    }
    catch (error) {
        display.textContent = "Error";
    }
}

// Sabai buttons ma click event
buttons.forEach(button => {
    button.addEventListener("click", () => {

        if (button.classList.contains("clear-btn")) {
            clearDisplay();
        }
        else if (button.classList.contains("del-btn")) {
            deletee();
        }
        else if (button.classList.contains("equal-btn")) {
            calculate();
        }
        else {
            appendToDisplay(button.textContent);
        }

    });
});