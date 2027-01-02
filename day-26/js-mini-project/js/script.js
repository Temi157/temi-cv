const tipInput = document.getElementById("tip");
const tipButtons = document.getElementById("tip-buttons");

const tipOptions = [5, 10, 15, 20];

for (const percent of tipOptions) {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = `${percent}%`;

  button.addEventListener("click", () => {
    tipInput.value = percent;
  });

  tipButtons.appendChild(button);
}

const form = document.getElementById("bill-form");
const billInput = document.getElementById("bill");
const peopleInput = document.getElementById("people");
const errorText = document.getElementById("error");
const result = document.getElementById("result");
const resetButton = document.getElementById("reset-btn");

function getError(bill, tip, people) {
  if (billInput.value === "" || bill <= 0) {
    return "Enter a bill greater than 0.";
  } else if (tipInput.value === "" || tip < 0) {
    return "Enter a tip of 0 or more.";
  } else if (!Number.isInteger(people) || people < 1) {
    return "People must be a whole number, at least 1.";
  }
  return "";
}

function calculate(bill, tip, people) {
  const tipAmount = bill * tip / 100;
  const total = bill + tipAmount;
  return { tipAmount, total, share: total / people };
}

function formatMoney(amount) {
  return `₦${amount.toFixed(2)}`;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const bill = Number(billInput.value);
  const tip = Number(tipInput.value);
  const people = Number(peopleInput.value);

  const message = getError(bill, tip, people);
  errorText.textContent = message;

  if (message !== "") {
    result.textContent = "";
    return;
  }

  const answer = calculate(bill, tip, people);
  const lines = [
    `Tip: ${formatMoney(answer.tipAmount)}`,
    `Total: ${formatMoney(answer.total)}`,
    `Each person pays: ${formatMoney(answer.share)}`
  ];

  result.textContent = "";
  for (const line of lines) {
    const paragraph = document.createElement("p");
    paragraph.textContent = line;
    result.appendChild(paragraph);
  }
});

resetButton.addEventListener("click", () => {
  form.reset();
  errorText.textContent = "";
  result.textContent = "";
});