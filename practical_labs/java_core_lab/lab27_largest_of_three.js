// Lab 27: Largest of Three Numbers
const a = 45;
const b = 82;
const c = 61;

if (a === b && b === c) {
  console.log("All three numbers are equal:", a);
} else if (a >= b && a >= c) {
  console.log("The largest number is:", a);
} else if (b >= a && b >= c) {
  console.log("The largest number is:", b);
} else {
  console.log("The largest number is:", c);
}
