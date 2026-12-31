// Lab 48: Function with an Array
function calculateTotal(arr) {
  let total = 0;
  for (let i = 0; i < arr.length; i++) {
    total += arr[i];
  }
  return total;
}

console.log("Total of [10, 20, 30]:", calculateTotal([10, 20, 30]));
console.log("Total of [5, 15, 25, 35]:", calculateTotal([5, 15, 25, 35]));
