const display = document.getElementById("display");
const buttons = {
  clear: document.querySelector(".btn-clear"),
  backspace: document.querySelector(".btn-backspace"),
  theme: document.querySelector(".btn-theme"),
  equal: document.querySelector(".btn-equal"),
  zero: document.querySelector(".btn-zero"),
  numbers: document.querySelectorAll(".btn-number"),
  operators: document.querySelectorAll(".btn-operator")
};

const MAX_LENGTH = 12;
const operatorsList = ["+", "-", "×", "÷"];
let currentInput = "0";

const themeGroups = [
  { 
    clear: {bg:'#4b1535', fg:'#cb8baa'},
    operator: {bg:'#71557a', fg:'#fdfdfd'},
    equal: {bg:'#3a345b', fg:'#fdfdfd'},
    zero: {bg:'#f3c8dd', fg:'#cb8baa'},
    number: {bg:'#f3c8dd', fg:'#cb8baa'},
    backspace: {bg:'#4b1535', fg:'#d183a9'},
    theme: {bg:'#3a345b', fg:'#fdfdfd'}
  },
  { 
    clear: {bg:'#7d0531', fg:'#dbbabf'},
    operator: {bg:'#d183a9', fg:'#fdfdfd'},
    equal: {bg:'#75824d', fg:'#fdfdfd'},
    zero: {bg:'#dbbabf', fg:'#b05276'},
    number: {bg:'#dbbabf', fg:'#b05276'},
    backspace: {bg:'#7d0531', fg:'#dbbabf'},
    theme: {bg:'#75824d', fg:'#fdfdfd'}
  },
  { 
    clear: {bg:'#794c9e', fg:'#29264c'},
    operator: {bg:'#501f5b', fg:'#fdfdfd'},
    equal: {bg:'#29264c', fg:'#fdfdfd'},
    zero: {bg:'#f9cbdf', fg:'#8f7ab8'},
    number: {bg:'#f9cbdf', fg:'#8f7ab8'},
    backspace: {bg:'#794c9e', fg:'#29264c'},
    theme: {bg:'#29264c', fg:'#fdfdfd'}
  },
  { 
    clear: {bg:'#041a38', fg:'#d8e7ee'},
    operator: {bg:'#4a9acb', fg:'#fdfdfd'},
    equal: {bg:'#394c5c', fg:'#fdfdfd'},
    zero: {bg:'#97d4f1', fg:'#394c5c'},
    number: {bg:'#97d4f1', fg:'#394c5c'},
    backspace: {bg:'#041a38', fg:'#d8e7ee'},
    theme: {bg:'#394c5c', fg:'#fdfdfd'}
  }
];

let currentThemeIndex = localStorage.getItem("currentThemeIndex");
currentThemeIndex = currentThemeIndex ? parseInt(currentThemeIndex) : 0;

function applyTheme() {
  const theme = themeGroups[currentThemeIndex];
  buttons.clear.style.background = theme.clear.bg;
  buttons.clear.style.color = theme.clear.fg;
  buttons.backspace.style.background = theme.backspace.bg;
  buttons.backspace.style.color = theme.backspace.fg;
  buttons.theme.style.background = theme.theme.bg;
  buttons.theme.style.color = theme.theme.fg;
  buttons.equal.style.background = theme.equal.bg;
  buttons.equal.style.color = theme.equal.fg;
  buttons.zero.style.background = theme.zero.bg;
  buttons.zero.style.color = theme.zero.fg;
  buttons.numbers.forEach(btn => {
    if(btn !== buttons.zero) {
      btn.style.background = theme.number.bg;
      btn.style.color = theme.number.fg;
    }
  });
  buttons.operators.forEach(btn => {
    btn.style.background = theme.operator.bg;
    btn.style.color = theme.operator.fg;
  });
}

function changeTheme() {
  currentThemeIndex = (currentThemeIndex + 1) % themeGroups.length;
  applyTheme();
  localStorage.setItem("currentThemeIndex", currentThemeIndex);
}

function updateDisplay() {
  display.textContent = currentInput;
}

buttons.clear.addEventListener("click", () => {
  currentInput = "0";
  updateDisplay();
});

buttons.backspace.addEventListener("click", () => {
  currentInput = currentInput.length === 1 ? "0" : currentInput.slice(0, -1);
  updateDisplay();
});

buttons.theme.addEventListener("click", changeTheme);

buttons.numbers.forEach(btn => {
  btn.addEventListener("click", () => {
    if(currentInput === "0") currentInput = btn.textContent;
    else if(currentInput.length < MAX_LENGTH) currentInput += btn.textContent;
    updateDisplay();
  });
});

buttons.operators.forEach(btn => {
  btn.addEventListener("click", () => {
    const lastChar = currentInput[currentInput.length-1];
    currentInput = operatorsList.includes(lastChar) ? currentInput.slice(0, -1) + btn.textContent : currentInput + btn.textContent;
    updateDisplay();
  });
});

buttons.equal.addEventListener("click", () => {
  try {
    let exp = currentInput.replaceAll('×', '*').replaceAll('÷','/');
    let result = eval(exp);
    if(result.toString().length > MAX_LENGTH) result = result.toExponential(6);
    currentInput = result.toString();
  } catch {
    currentInput = "Error";
  }
  updateDisplay();
});

applyTheme();
updateDisplay();

window.addEventListener('load', () => {
  const splash = document.getElementById('splash');
  const calculatorWrapper = document.querySelector('.calculator-wrapper');
  setTimeout(() => {
    splash.style.display = 'none';
    calculatorWrapper.style.display = 'flex';
  }, 2000);
});