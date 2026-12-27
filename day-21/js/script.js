5 + 3     // 8
10 - 4    // 6
3 * 4     // 12
10 / 4    // 2.5
10 % 3    // 1 (remainder)
2 ** 3    // 8 (power)

let n = 5;
n += 2;   // n is now 7
n++;      // n is now 8

5 > 3      // true
5 <= 4     // false
5 === 5    // true
5 === "5"  // false (different types)
5 !== "5"  // true

const age = Number(prompt("Enter your age: "));

if (age >= 18) {
  console.log("You are eligible to vote.");
} else {
  console.log("You are too young to vote.");
}

const score = Number(prompt("Enter your score (0-100): "));

if (score >= 85) {
  console.log("Grade: A");
} else if (score >= 70) {
  console.log("Grade: B");
} else if (score >= 60) {
  console.log("Grade: C");
} else if (score >= 55) {
  console.log("Grade: D");
} else {
  console.log("Grade: F");
}

const username = prompt("Username");
const password = prompt("Password");

if (username === "admin" && password === "password") {
  console.log("Welcome back!");
} else {
  console.log("Incorrect username or password.");
}

const day = (prompt("Enter a day of the week") || "").toLowerCase();

if (day === "saturday" || day === "sunday") {
  console.log("It's the weekend!");
} else {
  console.log("It's a weekday.");
}