// Select elements
const heading = document.querySelector("h1");
const paragraph = document.querySelector("p");
const list = document.querySelector("ul");
const image = document.querySelector("img");

// Change text
heading.textContent = "Hello from JavaScript";
paragraph.textContent = "JavaScript changed this text.";

// Style directly (try it, then comment it out)
// heading.style.color = "teal";

// The better way: use a CSS class
heading.classList.add("highlight");

// toggle = on if it's off, off if it's on
paragraph.classList.toggle("highlight"); // on
paragraph.classList.toggle("highlight"); // off

// remove = take it away
paragraph.classList.add("highlight");
paragraph.classList.remove("highlight");

// Change an attribute
image.src = "images/edit_2.jpg";

// Create a new element and add it to the list
const item = document.createElement("li");
item.textContent = "A new list item";
list.append(item);

// Mood changer
function changeMood() {
  const isHappy = document.body.classList.toggle("happy");

  if (isHappy) {
    heading.textContent = "I am happy 😄";
  } else {
    heading.textContent = "I am chill 😌";
  }
}

changeMood(); // runs once when the page loads

const button = document.querySelector("button");
button.onclick = changeMood;