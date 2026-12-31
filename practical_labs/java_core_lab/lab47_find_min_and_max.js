// Lab 47: Find the Minimum and Maximum
const numbers = [34, 12, 89, 5, 67, 23, 91, 18];

let min = numbers[0];
let max = numbers[0];

for (let i = 1; i < numbers.length; i++) {
  if (numbers[i] < min) {
    min = numbers[i];
  }
  if (numbers[i] > max) {
    max = numbers[i];
  }
}

console.log("Array:", numbers);
console.log("Smallest Number:", min);
console.log("Largest Number:", max);
