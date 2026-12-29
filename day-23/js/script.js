// Greeting, with a default value
function greet(name = "friend") {
  console.log(`Hello, ${name}!`);
}
greet("Ada");   // use your name
greet("Tunde"); // a friend's name
greet();        // Hello, friend!

// Add, written as an arrow function
const add = (a, b) => a + b;
const sum = add(5, 3);
console.log(sum); // 8

// Discount calculator
function calculateDiscount(price, percent) {
  return price - (price * percent) / 100;
}
console.log(calculateDiscount(5000, 10)); // 4500

// Age check inside an if statement
function isAdult(age) {
  return age >= 18;
}

if (isAdult(17)) {
  console.log("You are an adult");
} else {
  console.log("You are a minor");
}

// Scope test: keep this at the very bottom
function testScope() {
  const secret = "hidden";
}
testScope();
console.log(secret); // ReferenceError: secret is not defined