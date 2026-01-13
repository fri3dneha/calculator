const clickSound = new Audio("click.mp3");
clickSound.volume = 0.2;

const display = document.querySelector(".display");
const buttons = document.querySelectorAll("button");

let currentValue = "";
let previousValue = "";
let operator = "";
let isCalculating = false;

// Update display safely
function updateDisplay(value) {
  display.value = value === "" ? "0" : value;
}

// Perform calculation
function calculate() {
  const prev = parseFloat(previousValue);
  const current = parseFloat(currentValue);

  if (isNaN(prev) || isNaN(current)) return "";

  switch (operator) {
    case "+":
      return prev + current;
    case "-":
      return prev - current;
    case "*":
      return prev * current;
    case "/":
      return current === 0 ? "Error" : prev / current;
    default:
      return "";
  }
}

// Handle equals logic
function handleEquals() {
  if (isCalculating) return;
  if (currentValue === "" || previousValue === "") return;

  isCalculating = true;

  const result = calculate();
  updateDisplay(result);

  // Display flash animation
  display.classList.add("flash");
  setTimeout(() => display.classList.remove("flash"), 180);

  currentValue = result.toString();
  previousValue = "";
  operator = "";

  setTimeout(() => isCalculating = false, 200);
}

// Handle button input
function handleInput(value) {
  // Clear
  if (value === "C" || value === "CE") {
    currentValue = "";
    previousValue = "";
    operator = "";
    updateDisplay("0");
    return;
  }

  // Backspace
  if (value === "←") {
    currentValue = currentValue.slice(0, -1);
    updateDisplay(currentValue);
    return;
  }

  // Number or decimal
  if (!isNaN(value) || value === ".") {
    if (value === "." && currentValue.includes(".")) return;
    currentValue += value;
    updateDisplay(currentValue);
    return;
  }

  // Operator
  if (["+", "-", "*", "/"].includes(value)) {
    if (currentValue === "") return;
    previousValue = currentValue;
    operator = value;
    currentValue = "";
    return;
  }

  // Equals
  if (value === "=") {
    handleEquals();
  }
}

// Mouse click support
    buttons.forEach(button => {
    button.addEventListener("click", () => {
    clickSound.currentTime = 0;
    clickSound.play();
    handleInput(button.textContent);
  });
});


// Keyboard support
document.addEventListener("keydown", (event) => {
  const key = event.key;

  if (!isNaN(key)) handleInput(key);
  if (key === ".") handleInput(".");
  if (["+", "-", "*", "/"].includes(key)) handleInput(key);
  if (key === "Enter") handleInput("=");
  if (key === "Backspace") handleInput("←");
  if (key === "Escape") handleInput("C");

  document.addEventListener("keydown", (event) => {
  const key = event.key;

  if (!isNaN(key)) {
    animateKey(key);
    handleInput(key);
  }

  if (key === ".") {
    animateKey(".");
    handleInput(".");
  }

  if (["+", "-", "*", "/"].includes(key)) {
    animateKey(key);
    handleInput(key);
  }

  if (key === "Enter") {
    animateKey("=");
    handleInput("=");
  }

  if (key === "Backspace") {
    animateKey("←");
    handleInput("←");
  }

  if (key === "Escape") {
    animateKey("C");
    handleInput("C");
  }
});

});
