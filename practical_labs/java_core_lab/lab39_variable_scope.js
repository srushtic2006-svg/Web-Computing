// Lab 39: Variable Scope
const globalVar = "I am a global variable";

function testScope() {
  const localVar = "I am a local variable";
  console.log("Inside function - Global:", globalVar);
  console.log("Inside function - Local:", localVar);
}

testScope();

try {
  console.log(localVar);
} catch (error) {
  console.log("Outside function - Accessing localVar caused an error:", error.message);
}

// Demonstrating let vs const
let mutableValue = 10;
console.log("Initial let value:", mutableValue);
mutableValue = 25;
console.log("Reassigned let value:", mutableValue);

const fixedValue = 50;
console.log("Initial const value:", fixedValue);
try {
  fixedValue = 100;
} catch (error) {
  console.log("Reassigning const caused an error:", error.message);
}
