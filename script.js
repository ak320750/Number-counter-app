let count = 0;

function increase() {
  count++;
  updateDisplay();
}

function decrease() {
  count--;
  updateDisplay();
}

function reset() {
  count = 0;
  updateDisplay();
}

function updateDisplay() {
  const countElement = document.getElementById("count");
  countElement.textContent = count;

  // update color
  if (count > 0) {
    countElement.className = "positive";
  } else if (count < 0) {
    countElement.className = "negative";
  } else {
    countElement.className = "zero";
  }
}

function toggleTheme() {
  document.body.classList.toggle("dark");
}
