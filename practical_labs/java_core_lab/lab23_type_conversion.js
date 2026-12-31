// Lab 23: Type Conversion
const numAsString = "25";
console.log("Original value:", numAsString, "| Type:", typeof numAsString);

const convertedNumber = Number(numAsString);
const result = convertedNumber + 10;
console.log("After adding 10:", result, "| Type:", typeof result);

const originalNumber = 100;
const convertedString = String(originalNumber);
console.log("Number converted to string:", convertedString, "| Type:", typeof convertedString);
