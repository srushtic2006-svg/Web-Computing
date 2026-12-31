// Lab 45: Array of Numbers
const numbers = [12, 45, 7, 89, 23, 56, 34, 91, 18, 60];

let sum = 0;
let largest = numbers[0];

console.log("Numbers in the array:");
for (let i = 0; i < numbers.length; i++) {
  console.log(numbers[i]);
  sum += numbers[i];
  if (numbers[i] > largest) {
    largest = numbers[i];
  }
}

const average = sum / numbers.length;
console.log("Sum:", sum);
console.log("Average:", average.toFixed(2));
console.log("Largest Number:", largest);
