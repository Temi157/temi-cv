const hobbies = ["reading", "football", "coding", "videogames", "music"];

console.log(hobbies[0]);       // "reading"
console.log(hobbies.length);   // 5

hobbies.push("painting");   // adds to the end
console.log(hobbies);

hobbies.pop();              // removes the last item
console.log(hobbies);

hobbies[1] = "basketball";  // replaces the item at index 1
console.log(hobbies);

for (let i = 1; i <= 10; i++) {
  console.log(i);
}

const number = 7;

for (let i = 1; i <= 12; i++) {
  console.log(`${number} x ${i} = ${number * i}`);
}

for (const hobby of hobbies) {
  console.log("I enjoy " + hobby);
}

let countdown = 5;

while (countdown > 0) {
  console.log(countdown);
  countdown--;
}

console.log("Go!");

const numbers = [4, 8, 12, 16, 20, 24];
let total = 0;

for (const n of numbers) {
  total += n;   // same as: total = total + n
}

console.log("Total:", total);   // Total: 84