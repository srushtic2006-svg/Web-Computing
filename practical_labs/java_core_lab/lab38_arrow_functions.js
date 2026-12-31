// Lab 38: Arrow Functions
const sum = (a, b) => a + b;
const checkEvenOdd = (num) => (num % 2 === 0 ? "Even" : "Odd");
const greet = (name) => `Hello, ${name}! Welcome to JavaScript.`;

console.log("Sum (8 + 12):", sum(8, 12));
console.log("Is 7 even or odd?", checkEvenOdd(7));
console.log("Is 14 even or odd?", checkEvenOdd(14));
console.log(greet("Rahul"));
