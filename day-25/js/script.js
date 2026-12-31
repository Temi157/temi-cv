const display = document.querySelector("#display");
let count = 0;

function addOne() {
  count++;
  display.textContent = count;
}

function subtractOne() {
  count--;
  display.textContent = count;
}

function resetCount() {
  count = 0;
  display.textContent = count;
}

document.querySelector("#add").addEventListener("click", addOne);
document.querySelector("#subtract").addEventListener("click", subtractOne);
document.querySelector("#reset").addEventListener("click", resetCount);

const previewName = document.querySelector("#preview-name");
const greeting = document.querySelector("#greeting");

previewName.addEventListener("input", () => {
  const typed = previewName.value.trim();
  greeting.textContent = typed ? `Hello, ${typed}!` : "";
});

const form = document.querySelector("#signup");
const message = document.querySelector("#message");

form.addEventListener("submit", (event) => {
  event.preventDefault(); // stops the page reloading

  const name = form.elements["name"].value.trim();
  const email = form.elements["email"].value.trim();

  if (name === "" || !email.includes("@")) {
    message.textContent = "Please enter your name and a valid email.";
    message.className = "error";
  } else {
    message.textContent = `Thanks, ${name}! You are signed up.`;
    message.className = "success";
    form.reset();
  }
});