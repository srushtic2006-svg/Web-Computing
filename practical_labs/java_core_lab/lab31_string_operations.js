// Lab 31: String Operations
const fullName = "Aarav Sharma";
const targetLetter = "a";

console.log("Full Name:", fullName);
console.log("Total Characters:", fullName.length);
console.log("Uppercase:", fullName.toUpperCase());
console.log("Lowercase:", fullName.toLowerCase());
console.log("First Character:", fullName[0]);
console.log("Last Character:", fullName[fullName.length - 1]);
console.log(`Contains letter '${targetLetter}'?`, fullName.toLowerCase().includes(targetLetter.toLowerCase()));
