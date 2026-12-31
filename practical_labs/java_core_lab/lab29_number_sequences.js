// Lab 29: Number Sequences
console.log("1. Numbers from 1 to 20:");
let seq = "";
for (let i = 1; i <= 20; i++) {
  seq += i + " ";
}
console.log(seq.trim());

console.log("\n2. Even numbers between 1 and 50:");
let evens = "";
for (let i = 1; i <= 50; i++) {
  if (i % 2 === 0) {
    evens += i + " ";
  }
}
console.log(evens.trim());

let sum = 0;
for (let i = 1; i <= 100; i++) {
  sum += i;
}
console.log("\n3. Sum of numbers from 1 to 100:", sum);
