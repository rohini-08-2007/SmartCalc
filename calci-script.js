let display = document.getElementById("display");
let historyList = document.getElementById("historyList");
let historyBox = document.getElementById("historyBox");
let menu = document.getElementById("menu");

/* MENU */
function toggleMenu() {
  menu.classList.toggle("show");
}

/* HISTORY TOGGLE */
function openHistory() {
historyBox.classList.toggle("active");

  const historyBtn = document.getElementById("historyBtn");

  if (historyBox.classList.contains("active")) {
    historyBtn.textContent = "Hide History";
  } else {
    historyBtn.textContent = "View History";
  }

  menu.classList.remove("show");

 }

/* CALCULATOR */
function append(value) {
  display.value += value;
}

function clearDisplay() {
  display.value = "";
}

function deleteLast() {
  display.value = display.value.slice(0, -1);
}

function calculate() {
  try {

    let result = eval(display.value);

    let li = document.createElement("li");
    li.textContent = display.value + " = " + result;

    historyList.prepend(li);

    display.value = result;

  } catch {
    display.value = "Error";
  }
}