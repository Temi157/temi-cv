console.log("Hello, JavaScript!");

// Store values that won't change (const) and ones that might (let)
const userName = "Temiloluwa";
let age = 16;

// One variable of each type, checked with typeof
const isStudent = true;
console.log(typeof userName);      // "string"
console.log(typeof age);       // "number"
console.log(typeof isStudent); // "boolean"

// Template literal to join text and variables
const message = `I am ${userName} and I am ${age} years old.`;
console.log(message);

// Maths with +, -, *, / and %
const currentYear = 2026;
const birthYear = currentYear - age;
console.log(`I was born in ${birthYear}.`);
console.log(`Remainder of age divided by 2: ${age % 2}`);

// Changing a let variable
age = age + 1;
console.log(`Next year I will be ${age}.`);