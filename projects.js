// 1. Apne marks ko total marks se divide karo. Phir 100 se multiply karo.
const marks = document.getElementById("marks");
const total = document.getElementById("total");
const percent = document.getElementById("percent");

function calculateMarks() {
  const got = marks.valueAsNumber;
  const max = total.valueAsNumber;

  if (max > 0 && got >= 0 && got <= max) {
    percent.value = (got / max * 100).toFixed(2) + "%";
  } else {
    percent.value = "Check both marks.";
  }
}

marks.oninput = calculateMarks;
total.oninput = calculateMarks;
calculateMarks();

// 2. Ek glass ka price aur glasses ki sankhya multiply karo.
const juice = document.getElementById("juice");
const glasses = document.getElementById("glasses");
const bill = document.getElementById("bill");

function calculateBill() {
  if (glasses.value && glasses.validity.valid) {
    bill.value = "Total ₹" + juice.value * glasses.valueAsNumber;
  } else {
    bill.value = "Enter 1 to 99 whole glasses.";
  }
}

juice.onchange = calculateBill;
glasses.oninput = calculateBill;
calculateBill();

// 3. Sirf un boxes ko gino jin par tick laga hai.
const tasks = document.querySelectorAll("#video input");
const progress = document.getElementById("progress");

function countTasks() {
  const done = document.querySelectorAll("#video input:checked");
  progress.value = done.length + " of " + tasks.length + " checked";
}

for (const task of tasks) {
  task.onchange = countTasks;
}
countTasks();

// 4. Form ka message isi page par dikhao. Email send nahi hota.
const form = document.querySelector("form");
const preview = document.getElementById("preview");

form.onsubmit = function (event) {
  event.preventDefault();
  const fields = form.elements;
  preview.value = fields.name.value + " (" + fields.email.value + ")\n"
    + fields.message.value;
};

form.oninput = function () {
  preview.value = "";
};
