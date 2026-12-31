// Lab 26: Number Checker
const number = 124;

console.log("Checking number:", number);

if (number > 0) {
  console.log("The number is Positive.");
} else if (number < 0) {
  console.log("The number is Negative.");
} else {
  console.log("The number is Zero.");
}

if (number % 2 === 0) {
  console.log("The number is Even.");
} else {
  console.log("The number is Odd.");
}

if (number > 100) {
  console.log("The number is greater than 100.");
} else {
  console.log("The number is not greater than 100.");
}
