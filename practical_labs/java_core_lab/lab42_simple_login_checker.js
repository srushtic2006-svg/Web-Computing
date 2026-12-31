// Lab 42: Simple Login Checker
const storedUsername = "admin";
const storedPassword = "password123";

const enteredUsername = "admin";
const enteredPassword = "password123";

if (enteredUsername === storedUsername && enteredPassword === storedPassword) {
  console.log("Login successful! Welcome back.");
} else {
  console.log("Invalid credentials. Please try again.");
}
