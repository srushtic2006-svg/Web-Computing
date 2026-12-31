// Lab 44: Count Characters
const sentence = "JavaScript makes web development interactive";
const targetChar = "e";

let charCount = 0;
let spaceCount = 0;

for (let i = 0; i < sentence.length; i++) {
  if (sentence[i].toLowerCase() === targetChar.toLowerCase()) {
    charCount++;
  }
  if (sentence[i] === " ") {
    spaceCount++;
  }
}

console.log("Sentence:", sentence);
console.log("Total Characters:", sentence.length);
console.log(`Occurrences of '${targetChar}':`, charCount);
console.log("Number of Spaces:", spaceCount);
