// Lab 32: Working with Sentences
const sentence = "   JavaScript is fun and powerful!   ";

console.log("Original Sentence:", JSON.stringify(sentence));
console.log("Contains 'fun'?", sentence.includes("fun"));
console.log("Replaced 'fun' with 'awesome':", sentence.trim().replace("fun", "awesome"));
console.log("Trimmed Sentence:", JSON.stringify(sentence.trim()));
console.log("Uppercase Sentence:", sentence.trim().toUpperCase());
