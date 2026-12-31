// Lab 35: Working with Arrays
const numbers = [45, 12, 89, 34, 67, 23];

const ascending = [...numbers].sort((a, b) => a - b);
const descending = [...numbers].sort((a, b) => b - a);
const target = 34;

console.log("Original Array:", numbers);
console.log("Ascending Order:", ascending);
console.log("Descending Order:", descending);
console.log(`Position (index) of ${target}:`, numbers.indexOf(target));
console.log(`Includes ${target}?`, numbers.includes(target));
console.log("Total Elements:", numbers.length);
