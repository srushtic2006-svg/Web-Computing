// Lab 37: Functions with Conditions
function checkEligibility(age) {
  if (age >= 18) {
    return "Eligible";
  } else {
    return "Not Eligible";
  }
}

console.log("Age 20:", checkEligibility(20));
console.log("Age 15:", checkEligibility(15));
console.log("Age 18:", checkEligibility(18));
